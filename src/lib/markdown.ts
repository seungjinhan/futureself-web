// 요약은 마크다운으로 써도 돼요(굵게, 목록, 제목, 링크 등). 상세 화면에서 그려서 보여줘요.
// 요약은 관리자만 쓰지만, 그래도 HTML은 실행하지 않고 글자로 보여주고 링크는 http(s)·메일만 살려요. 그림은 설명 글자만 보여줘요.
import { Marked } from "marked";

const SAFE_LINK = /^(https?:\/\/|mailto:)/i;
const ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

const marked = new Marked({
  gfm: true,
  // 마크다운이 아닌 예전 요약도 줄바꿈이 그대로 보이게 해요.
  breaks: true,
  async: false,
  renderer: {
    html({ text }) {
      return escapeHtml(text);
    },
    image({ text }) {
      return escapeHtml(text);
    },
    link({ href, tokens }) {
      const inner = this.parser.parseInline(tokens);
      return SAFE_LINK.test(href) ? `<a href="${escapeHtml(href)}">${inner}</a>` : inner;
    },
    // "7~8시간 … 3~5분"처럼 한국어 범위 표시가 취소선이 되지 않게, 물결표 두 개(~~)만 취소선으로 그려요.
    del({ tokens, raw }) {
      const inner = this.parser.parseInline(tokens);
      return raw.startsWith("~~") ? `<del>${inner}</del>` : `~${inner}~`;
    },
  },
});

/** 요약 마크다운을 화면에 넣을 HTML로 바꿔요. */
export function markdownToHtml(text: string): string {
  return marked.parse(text) as string;
}
