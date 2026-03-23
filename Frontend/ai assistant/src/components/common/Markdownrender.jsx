import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { dracula } from 'react-syntax-highlighter/dist/esm/styles/prism';

const MarkdownRenderer = ({ contents }) => {
  return (
    <ReactMarkdown
      components={{
        h1: ({ node, ...props }) => (
          <h1 className="text-2xl font-bold text-slate-800 mt-8 mb-4" {...props} />
        ),
        h2: ({ node, ...props }) => (
          <h2 className="text-xl font-bold text-slate-800 mt-6 mb-3" {...props} />
        ),
        h3: ({ node, ...props }) => (
          <h3 className="text-lg font-bold text-slate-700 mt-5 mb-2" {...props} />
        ),
        h4: ({ node, ...props }) => (
          <h4 className="text-base font-bold text-slate-700 mt-4 mb-2" {...props} />
        ),
        p: ({ node, ...props }) => (
          <p className="text-slate-600 leading-relaxed mb-4" {...props} />
        ),
        a: ({ node, ...props }) => (
          <a className="text-emerald-600 hover:text-emerald-700 underline" {...props} />
        ),
        ul: ({ node, ...props }) => (
          <ul className="list-disc list-inside text-slate-600 mb-4 ml-4 space-y-1" {...props} />
        ),
        ol: ({ node, ...props }) => (
          <ol className="list-decimal list-inside text-slate-600 mb-4 ml-4 space-y-1" {...props} />
        ),
        li: ({ node, ...props }) => (
          <li className="text-slate-600" {...props} />
        ),
        strong: ({ node, ...props }) => (
          <strong className="font-semibold text-slate-800" {...props} />
        ),
        em: ({ node, ...props }) => (
          <em className="italic text-slate-700" {...props} />
        ),
        blockquote: ({ node, ...props }) => (
          <blockquote className="border-l-4 border-emerald-500 pl-4 py-2 bg-emerald-50/50 italic text-slate-700 mb-4" {...props} />
        ),
        code: ({ node, inline, className, children, ...props }) => {
          const match = /language-(\w+)/.exec(className || '');
          return !inline && match ? (
            <SyntaxHighlighter
              style={dracula}
              language={match[1]}
              PreTag="div"
              className="rounded-lg my-4 text-sm"
              {...props}
            >
              {String(children).replace(/\n$/, '')}
            </SyntaxHighlighter>
          ) : (
            <code className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
              {children}
            </code>
          );
        },
        pre: ({ node, ...props }) => (
          <pre className="bg-slate-900 rounded-lg p-4 overflow-x-auto my-4" {...props} />
        ),
      }}
    >
      {contents}
    </ReactMarkdown>
  );
};

export default MarkdownRenderer;