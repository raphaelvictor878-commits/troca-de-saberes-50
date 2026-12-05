import React from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Sparkles, X } from "lucide-react";

function plainText(node) {
  return node.value ?? (node.children ?? []).map(plainText).join("");
}

// A primeira coluna identifica a conexão e a segunda explica a sugestão.
function recommendationCards() {
  return (tree) => {
    tree.children = tree.children.flatMap((block) => {
      if (block.type !== "table") return [block];
      const [header, ...rows] = block.children;
      const columns = header.children.map((cell) =>
        plainText(cell).trim().toLowerCase(),
      );
      if (
        columns.length !== 2 ||
        !/conexão|pessoa|participante|perfil/.test(columns[0]) ||
        !/justificativa|motivo|por qu[eê]|razão/.test(columns[1])
      )
        return [block];
      return rows.map((row) => ({
        type: "blockquote",
        data: {
          hName: "article",
          hProperties: { className: ["connection-card"] },
        },
        children: row.children.map((cell, i) => ({
          type: i === 0 ? "heading" : "paragraph",
          ...(i === 0 ? { depth: 4 } : {}),
          children: cell.children,
        })),
      }));
    });
  };
}

const components = {
  a: ({ children }) => <>{children}</>,
  img: () => null,
  table: ({ children }) => (
    <div className="suggestion-table">
      <table>{children}</table>
    </div>
  ),
  h1: ({ children }) => <h3>{children}</h3>,
  h2: ({ children }) => <h3>{children}</h3>,
};

export default function RecommendationPanel({ text, onClose }) {
  return (
    <section className="suggestion-panel" aria-labelledby="suggestion-title">
      <header className="suggestion-header">
        <span className="suggestion-icon" aria-hidden="true">
          <Sparkles size={22} />
        </span>
        <h2 id="suggestion-title">Sugestão inteligente</h2>
        <button type="button" onClick={onClose} aria-label="Fechar sugestão">
          <X size={20} />
        </button>
      </header>
      <div className="suggestion-content">
        <Markdown
          remarkPlugins={[remarkGfm, recommendationCards]}
          components={components}
          skipHtml
        >
          {text}
        </Markdown>
      </div>
    </section>
  );
}
