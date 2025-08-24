import { FC } from 'react';
import { JSONToken, TokenProps } from './JSONToken';

interface JSONSyntaxHighlighterProps {
  json: string;
}

export const JSONSyntaxHighlighter: FC<JSONSyntaxHighlighterProps> = ({ json }) => {
  const tokenize = (line: string): Array<{ type: TokenProps['type']; value: string }> => {
    const tokens: Array<{ type: TokenProps['type']; value: string }> = [];
    const regex = /("(?:[^"\\]|\\.)*")|(\btrue\b|\bfalse\b)|(\bnull\b)|(\b\d+\.?\d*\b)|([{}[\],:])|(\s+)|(.)/g;
    let match;

    while ((match = regex.exec(line)) !== null) {
      if (match[1]) tokens.push({ type: 'string', value: match[1] });
      else if (match[2]) tokens.push({ type: 'boolean', value: match[2] });
      else if (match[3]) tokens.push({ type: 'null', value: match[3] });
      else if (match[4]) tokens.push({ type: 'number', value: match[4] });
      else if (match[5]) tokens.push({ type: 'punctuation', value: match[5] });
      else if (match[6] || match[7]) tokens.push({ type: 'default', value: match[0] });
    }
    return tokens;
  };

  const lines = json.split('\n');

  return (
    <div className="font-mono text-sm overflow-x-auto">
      {lines.map((line, lineIndex) => (
        <div key={lineIndex} className="flex">
          <span className="text-gray-600 text-xs select-none pr-4 min-w-[3rem] text-right">
            {lineIndex + 1}
          </span>
          <span className="flex-1 whitespace-pre">
            {tokenize(line).map((token, tokenIndex) => (
              <JSONToken key={tokenIndex} type={token.type} value={token.value} />
            ))}
          </span>
        </div>
      ))}
    </div>
  );
};