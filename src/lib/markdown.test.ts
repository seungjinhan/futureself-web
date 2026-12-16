import { describe, expect, it } from "vitest";
import { markdownToHtml } from "./markdown";

describe("요약 마크다운", () => {
  it("굵게, 기울임, 목록, 제목을 그려요", () => {
    const html = markdownToHtml("# 제목\n\n**끌어당김의 법칙**\n*론다 번*\n\n*   **삶의 창조자:** 당신입니다\n*   **송신탑:** 퍼집니다\n\n1. 첫째\n2. 둘째");
    expect(html).toContain("<h1>제목</h1>");
    expect(html).toContain("<strong>끌어당김의 법칙</strong>");
    expect(html).toContain("<em>론다 번</em>");
    expect(html).toMatch(/<ul>\s*<li><strong>삶의 창조자:<\/strong> 당신입니다<\/li>/);
    expect(html).toMatch(/<ol>\s*<li>첫째<\/li>\s*<li>둘째<\/li>\s*<\/ol>/);
  });

  it("마크다운이 아닌 요약도 줄바꿈을 그대로 지켜요", () => {
    expect(markdownToHtml("첫 줄\n둘째 줄\n\n새 문단")).toBe("<p>첫 줄<br>둘째 줄</p>\n<p>새 문단</p>\n");
  });

  it("물결표 하나(7~8시간)는 취소선이 아니라 글자 그대로예요. 두 개(~~)만 취소선이에요", () => {
    const html = markdownToHtml("하루 7~8시간 자고 3~5분 걸어요. ~~지운 말~~ 3\\~10분");
    expect(html.match(/<del>/g)).toHaveLength(1);
    expect(html).toContain("7~8시간 자고 3~5분");
    expect(html).toContain("<del>지운 말</del>");
    expect(html).toContain("3~10분");
  });

  it("HTML은 실행되지 않고 글자로 보여요", () => {
    const html = markdownToHtml('<script>alert(1)</script>\n\n문장 <img src=x onerror="alert(1)"> 끝');
    expect(html).not.toMatch(/<script|<img/);
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).toContain("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;");
  });

  it("링크는 http(s)·메일만 살리고, 그림은 설명 글자로 보여줘요", () => {
    expect(markdownToHtml("[영상](https://youtu.be/abc)")).toContain('<a href="https://youtu.be/abc">영상</a>');
    expect(markdownToHtml("https://example.com/a?b=1&c=2")).toContain('<a href="https://example.com/a?b=1&amp;c=2">');
    const bad = markdownToHtml("[눌러요](javascript:alert(1)) ![표지](https://example.com/a.png)");
    expect(bad).not.toMatch(/javascript:|<a |<img/);
    expect(bad).toContain("눌러요");
    expect(bad).toContain("표지");
  });
});
