import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Edit3, Eye, Columns, Save, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import type { StorageFile } from '@/lib/storage-data';

interface MarkdownEditorProps {
  file: StorageFile;
  onClose: () => void;
}

type ViewMode = 'split' | 'edit' | 'preview';

export function MarkdownEditor({ file, onClose }: MarkdownEditorProps) {
  const [content, setContent] = useState(file.content || '');
  const [mode, setMode] = useState<ViewMode>('split');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const modeButtons: { key: ViewMode; icon: typeof Edit3; label: string }[] = [
    { key: 'edit', icon: Edit3, label: 'Edit' },
    { key: 'split', icon: Columns, label: 'Split' },
    { key: 'preview', icon: Eye, label: 'Preview' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      {/* Editor */}
      <div className="relative w-full max-w-6xl h-[85vh] glass-strong rounded-xl shadow-elevated flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border">
          <div className="flex items-center gap-3">
            <Edit3 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground">{file.name}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Mode toggle */}
            <div className="flex glass rounded-lg p-0.5">
              {modeButtons.map(({ key, icon: ModeIcon, label }) => (
                <button
                  key={key}
                  onClick={() => setMode(key)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    mode === key ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <ModeIcon className="w-3.5 h-3.5" /> {label}
                </button>
              ))}
            </div>

            <button onClick={handleCopy} className="p-2 rounded-lg hover:bg-secondary transition-colors hover-scale">
              {copied ? <Check className="w-4 h-4 text-tag-green" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover-scale transition-all">
              <Save className="w-3.5 h-3.5" /> Save
            </button>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-secondary transition-colors hover-scale">
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Editor pane */}
          {(mode === 'edit' || mode === 'split') && (
            <div className={`${mode === 'split' ? 'w-1/2 border-r border-border' : 'w-full'} flex flex-col`}>
              <div className="px-4 py-2 border-b border-border">
                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Editor</span>
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="flex-1 p-5 bg-transparent text-sm text-foreground font-mono leading-relaxed resize-none focus:outline-none placeholder:text-muted-foreground"
                spellCheck={false}
              />
            </div>
          )}

          {/* Preview pane */}
          {(mode === 'preview' || mode === 'split') && (
            <div className={`${mode === 'split' ? 'w-1/2' : 'w-full'} flex flex-col`}>
              <div className="px-4 py-2 border-b border-border">
                <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">Preview</span>
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                <div className="prose prose-invert prose-sm max-w-none
                  prose-headings:text-foreground prose-headings:font-semibold
                  prose-p:text-secondary-foreground/80
                  prose-a:text-primary prose-a:no-underline hover:prose-a:underline
                  prose-code:text-primary prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs
                  prose-pre:bg-secondary prose-pre:border prose-pre:border-border prose-pre:rounded-lg
                  prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground
                  prose-strong:text-foreground
                  prose-li:text-secondary-foreground/80
                  prose-th:text-foreground prose-td:text-secondary-foreground/80
                  prose-table:border-collapse
                  prose-th:border prose-th:border-border prose-th:px-3 prose-th:py-2 prose-th:bg-secondary/50
                  prose-td:border prose-td:border-border prose-td:px-3 prose-td:py-2
                  prose-hr:border-border
                ">
                  <ReactMarkdown>{content}</ReactMarkdown>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
