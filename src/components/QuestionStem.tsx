import React from 'react';

interface QuestionStemProps {
  text: string;
  className?: string;
}

/**
 * Renders a question stem, separating multi-line C code blocks from prose
 * so structs and functions display in crisp monospace.
 */
export const QuestionStem: React.FC<QuestionStemProps> = ({ text, className = '' }) => {
  const lines = text.split('\n');
  if (lines.length <= 1) {
    return <p className={`leading-relaxed ${className}`}>{text}</p>;
  }

  // Group contiguous code-like lines vs prose lines
  const blocks: { type: 'prose' | 'code'; content: string }[] = [];
  let currentType: 'prose' | 'code' | null = null;
  let buffer: string[] = [];

  const isCodeLine = (line: string) => {
    const trimmed = line.trim();
    if (!trimmed) return currentType === 'code';
    return (
      trimmed.startsWith('struct ') ||
      trimmed.startsWith('int ') ||
      trimmed.startsWith('void ') ||
      trimmed.startsWith('char ') ||
      trimmed.startsWith('float ') ||
      trimmed.startsWith('if ') ||
      trimmed.startsWith('return ') ||
      trimmed.startsWith('q[') ||
      trimmed === '{' ||
      trimmed === '};' ||
      trimmed === '}' ||
      trimmed.endsWith(';') ||
      trimmed.endsWith('{')
    );
  };

  for (const line of lines) {
    const lineType: 'prose' | 'code' = isCodeLine(line) ? 'code' : 'prose';
    if (currentType === null || currentType === lineType) {
      currentType = lineType;
      buffer.push(line);
    } else {
      blocks.push({ type: currentType, content: buffer.join('\n').trim() });
      currentType = lineType;
      buffer = [line];
    }
  }
  if (currentType && buffer.length > 0) {
    blocks.push({ type: currentType, content: buffer.join('\n').trim() });
  }

  return (
    <div className={`space-y-3 ${className}`}>
      {blocks.map((block, idx) =>
        block.type === 'code' ? (
          <pre
            key={idx}
            className="overflow-x-auto border-l-2 border-[#A8322B] bg-[#F5F2EA] px-4 py-3 font-mono text-xs sm:text-sm leading-relaxed text-[#24211E] dark:border-[#C7473D] dark:bg-[#1D1B18] dark:text-[#EDE9DF]"
          >
            <code>{block.content}</code>
          </pre>
        ) : (
          <p key={idx} className="leading-relaxed">
            {block.content}
          </p>
        )
      )}
    </div>
  );
};
