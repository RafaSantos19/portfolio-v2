import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownContent({ children }: { children: string }) {
  return <div className="article-prose">
    <Markdown remarkPlugins={[remarkGfm]} skipHtml components={{
      // The page already owns h1; article headings start at h2.
      h1: ({ children }) => <h2>{children}</h2>,
      table: ({ children }) => <div className="article-table-scroll"><table>{children}</table></div>,
      // Dimensions are unknown for authored Markdown images. Native responsive images preserve their ratio.
      // eslint-disable-next-line @next/next/no-img-element
      img: ({ alt, ...props }) => <img {...props} alt={alt ?? ""} loading="lazy" decoding="async" />,
    }}>{children}</Markdown>
  </div>;
}
