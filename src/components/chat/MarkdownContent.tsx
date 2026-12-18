import { Check, Copy } from "lucide-react";
import { isValidElement, type ComponentProps, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import { useCopy } from "@/hooks/useCopy";

type MarkdownProps = ComponentProps<typeof ReactMarkdown>;

const REMARK_PLUGINS: MarkdownProps["remarkPlugins"] = [remarkGfm];
const REHYPE_PLUGINS: MarkdownProps["rehypePlugins"] = [[rehypeHighlight, { ignoreMissing: true }]];

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function CodeBlock({ children }: { children?: ReactNode }) {
  const { copied, copy } = useCopy();

  return (
    <div className="my-3 overflow-hidden rounded-input border border-line bg-field">
      <div className="flex justify-end border-b border-line px-2 py-1">
        <button
          type="button"
          onClick={() => void copy(textOf(children).replace(/\n$/, ""))}
          aria-label={copied ? "Code copié" : "Copier le code"}
          title="Copier le code"
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[11px] leading-4 font-medium text-muted transition-colors hover:bg-hover hover:text-brand-strong focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:outline-none"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? "Copié" : "Copier"}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-3 text-[13px] leading-6">{children}</pre>
    </div>
  );
}

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className="calvis-md text-[15px] leading-7 break-words text-ink">
      <ReactMarkdown
        remarkPlugins={REMARK_PLUGINS}
        rehypePlugins={REHYPE_PLUGINS}
        components={{
          pre: ({ children }) => <CodeBlock>{children}</CodeBlock>,
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
