import React, { lazy, Suspense, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import type { Lesson } from '../types';
import { ChevronDown, ChevronRight, Copy, Check, Play, Lightbulb, AlertTriangle, ExternalLink, Code2, ListTree } from 'lucide-react';
import { cn } from '@lib/utils';

const Editor = lazy(() => import('@monaco-editor/react'));

function EditorFallback() {
  return <div className="h-full flex items-center justify-center text-xs text-muted-foreground bg-secondary/30">Ładowanie edytora...</div>;
}

interface LessonViewProps {
  lesson: Lesson;
  showExercises?: boolean;
}

function CodeBlock({ code, language = 'typescript' }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-4 rounded-lg overflow-hidden border border-border">
      <div className="flex items-center justify-between px-4 py-1.5 bg-secondary/80 text-xs text-muted-foreground font-mono">
        <span>{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-0.5 rounded hover:bg-accent transition-colors"
        >
          {copied ? <Check size={12} className="text-green-500" /> : <Copy size={12} />}
          <span>{copied ? 'Skopiowane!' : 'Kopiuj'}</span>
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{
          margin: 0,
          borderRadius: 0,
          padding: '1rem',
          fontSize: '13px',
          lineHeight: '1.5',
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}

function ExerciseCard({ exercise, index }: { exercise: Lesson['content']['exercises'][0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [userCode, setUserCode] = useState(exercise.startingCode || '');

  return (
    <div className="border border-border rounded-lg overflow-hidden mb-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-accent/50 transition-colors text-left"
      >
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold shrink-0">
          {index + 1}
        </span>
        <span className="font-medium text-sm flex-1">{exercise.title}</span>
        <Code2 size={14} className="text-muted-foreground" />
        {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-border">
          <p className="text-sm text-muted-foreground my-3">{exercise.description}</p>

          {exercise.startingCode && (
            <div className="mb-3">
              <div className="text-xs font-medium text-muted-foreground mb-2">Edytor kodu:</div>
              <div className="h-48 border border-border rounded-lg overflow-hidden">
                <Suspense fallback={<EditorFallback />}>
                  <Editor
                    height="100%"
                    defaultLanguage="typescript"
                    theme="vs-dark"
                    value={userCode}
                    onChange={(val) => setUserCode(val || '')}
                    options={{
                      minimap: { enabled: false },
                      fontSize: 13,
                      lineNumbers: 'on',
                      scrollBeyondLastLine: false,
                      automaticLayout: true,
                      tabSize: 2,
                    }}
                  />
                </Suspense>
              </div>
              <button
                className="flex items-center gap-1.5 mt-2 px-3 py-1.5 bg-primary/10 text-primary rounded-md text-xs hover:bg-primary/20 transition-colors"
              >
                <Play size={13} /> Uruchom kod
              </button>
            </div>
          )}

          {exercise.hints && exercise.hints.length > 0 && (
            <div className="mt-2">
              <button
                onClick={() => setShowHint(!showHint)}
                className="flex items-center gap-1.5 text-xs text-amber-400 hover:underline"
              >
                <Lightbulb size={13} />
                {showHint ? 'Ukryj podpowiedzi' : 'Pokaż podpowiedzi'}
              </button>
              {showHint && (
                <ul className="mt-2 space-y-1">
                  {exercise.hints.map((hint, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex items-start gap-2">
                      <Lightbulb size={12} className="text-amber-400 mt-0.5 shrink-0" />
                      {hint}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function LessonView({ lesson, showExercises = false }: LessonViewProps) {
  const [showTips, setShowTips] = useState(true);
  const [showMistakes, setShowMistakes] = useState(true);
  const toc = useMemo(() => [...lesson.content.theory.matchAll(/^#{2,3}\s+(.+)$/gm)]
    .slice(0, 12)
    .map((match) => ({ title: match[1].replace(/[`*_]/g, ''), level: match[0].startsWith('###') ? 3 : 2 })), [lesson.content.theory]);

  if (showExercises) {
    return (
      <div className="h-full overflow-y-auto p-6 animate-fade-in">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-bold mb-1">Ćwiczenia praktyczne</h2>
          <p className="text-sm text-muted-foreground mb-6">{lesson.description}</p>

          <div className="space-y-2">
            {lesson.content.exercises.map((exercise, index) => (
              <ExerciseCard key={exercise.id} exercise={exercise} index={index} />
            ))}
          </div>

          {/* Code Examples */}
          {lesson.content.codeExamples.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Code2 size={18} /> Przykładowy kod
              </h3>
              {lesson.content.codeExamples.map((code, i) => (
                <CodeBlock key={i} code={code} />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-4 sm:p-6 animate-fade-in reading-scroll">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]">
        <article className="max-w-3xl mx-auto w-full rounded-3xl bg-card/40 p-0 sm:p-2">
        {/* Objective */}
        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
          <h3 className="text-sm font-semibold text-primary mb-2 flex items-center gap-2">
            🎯 Cel lekcji
          </h3>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            className="text-sm text-muted-foreground prose-sm"
          >
            {lesson.content.objective}
          </ReactMarkdown>
        </div>

        {/* Theory */}
        <div className="markdown-content">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeRaw]}
            components={{
              code({ node, className, children, ...props }) {
                const match = /language-(\w+)/.exec(className || '');
                const isInline = !match;
                const codeString = String(children).replace(/\n$/, '');

                if (isInline) {
                  return (
                    <code className="bg-secondary px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
                      {children}
                    </code>
                  );
                }

                return <CodeBlock code={codeString} language={match![1]} />;
              },
              a({ href, children }) {
                return (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1"
                    onClick={(e) => {
                      e.preventDefault();
                      if (href) window.electronAPI?.openExternal(href);
                    }}
                  >
                    {children}
                    <ExternalLink size={12} />
                  </a>
                );
              },
            }}
          >
            {lesson.content.theory}
          </ReactMarkdown>
        </div>

        {/* Code examples */}
        {lesson.content.codeExamples.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Code2 size={18} /> Kod przykładowy
            </h3>
            {lesson.content.codeExamples.map((code, i) => (
              <CodeBlock key={i} code={code} />
            ))}
          </div>
        )}

        {/* Tips & Tricks */}
        {lesson.content.tipsAndTricks.length > 0 && (
          <div className="mt-6">
            <button
              onClick={() => setShowTips(!showTips)}
              className="flex items-center gap-2 text-sm font-semibold mb-3 hover:text-primary transition-colors"
            >
              <Lightbulb size={16} className="text-amber-400" />
              Tips & Tricks
              {showTips ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            {showTips && (
              <ul className="space-y-2">
                {lesson.content.tipsAndTricks.map((tip, i) => (
                  <li key={i} className="text-sm text-muted-foreground bg-accent/30 rounded-lg p-3">
                    {tip}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* Common Mistakes */}
        {lesson.content.commonMistakes.length > 0 && (
          <div className="mt-4 mb-8">
            <button
              onClick={() => setShowMistakes(!showMistakes)}
              className="flex items-center gap-2 text-sm font-semibold mb-3 hover:text-destructive transition-colors"
            >
              <AlertTriangle size={16} className="text-destructive" />
              Częste błędy
              {showMistakes ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            {showMistakes && (
              <div className="space-y-3">
                {lesson.content.commonMistakes.map((cm, i) => (
                  <div key={i} className="border border-destructive/20 rounded-lg p-4 bg-destructive/5">
                    <div className="flex items-start gap-2 mb-2">
                      <span className="text-destructive font-bold">❌</span>
                      <div>
                        <p className="text-sm font-medium text-destructive">{cm.mistake}</p>
                        <p className="text-sm text-muted-foreground mt-1">✅ {cm.solution}</p>
                      </div>
                    </div>
                    {cm.codeExample && <CodeBlock code={cm.codeExample} />}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* References */}
        {lesson.content.references && lesson.content.references.length > 0 && (
          <div className="mt-6 pt-6 border-t border-border">
            <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <ExternalLink size={15} /> Referencje i linki
            </h3>
            <ul className="space-y-2">
              {lesson.content.references.map((ref, i) => (
                <li key={i}>
                  <button
                    onClick={() => window.electronAPI?.openExternal(ref.url)}
                    className="text-sm text-primary hover:underline inline-flex items-center gap-1"
                  >
                    {ref.title}
                    <ExternalLink size={11} />
                  </button>
                  {ref.description && (
                    <p className="text-xs text-muted-foreground mt-0.5">{ref.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
        </article>
        <aside className="hidden xl:block">
          <div className="sticky top-4 rounded-2xl border border-border bg-card/70 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground mb-3"><ListTree size={14} /> W tym rozdziale</div>
            <div className="space-y-2">
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden"><div className="h-full w-2/3 progress-gradient" /></div>
              {toc.length === 0 ? <p className="text-xs text-muted-foreground">Czytaj w swoim tempie — najważniejsze sekcje znajdziesz w treści lekcji.</p> : toc.map((item, index) => (
                <div key={`${item.title}-${index}`} className={cn('text-xs leading-snug text-muted-foreground', item.level === 3 && 'pl-3 opacity-80')}>{item.title}</div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}