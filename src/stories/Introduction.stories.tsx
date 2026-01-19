import type { Meta } from "@storybook/react";

const meta: Meta = {
  title: "Introduction",
  parameters: {
    previewTabs: {
      canvas: { hidden: true },
    },
    viewMode: "docs",
  },
};

export default meta;

export const Welcome = {
  render: () => (
    <div style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>🎨 Design System</h1>
      <p>Figma 디자인 시스템 사상을 기반으로 한 컴포넌트 라이브러리입니다.</p>

      <h2>기술 스택</h2>
      <ul>
        <li><strong>Framework</strong>: Next.js 16+ (App Router)</li>
        <li><strong>Styling</strong>: Tailwind CSS v4+</li>
        <li><strong>UI Library</strong>: shadcn/ui (Base)</li>
        <li><strong>Component Variants</strong>: class-variance-authority (CVA)</li>
        <li><strong>배포 형태</strong>: WebView</li>
      </ul>

      <h2>📚 컴포넌트 구조</h2>
      
      <h3>Primitives (Atoms)</h3>
      <p>가장 기본적인 UI 요소들입니다.</p>
      <ul>
        <li>Button</li>
        <li>Input</li>
        <li>Badge</li>
      </ul>

      <h3>Compounds (Molecules)</h3>
      <p>Primitives를 조합한 컴포넌트들입니다.</p>
      <ul>
        <li>SearchBar</li>
        <li>Card</li>
        <li>FormField</li>
      </ul>

      <h3>Patterns (Organisms)</h3>
      <p>복잡한 UI 패턴과 섹션들입니다.</p>
      <ul>
        <li>Header</li>
        <li>Navigation</li>
        <li>Modal</li>
      </ul>

      <h3>Layouts (Templates)</h3>
      <p>페이지 레이아웃 템플릿들입니다.</p>
      <ul>
        <li>AppLayout</li>
        <li>AuthLayout</li>
      </ul>

      <h2>🎯 디자인 토큰</h2>
      <p>모든 컴포넌트는 디자인 토큰을 기반으로 구축되었습니다:</p>
      <ul>
        <li><strong>Color Tokens</strong>: Primitive + Semantic 색상</li>
        <li><strong>Typography Tokens</strong>: Font size, weight, line height</li>
        <li><strong>Spacing Tokens</strong>: 4px 기반 스페이싱</li>
        <li><strong>Border Radius</strong>: 일관된 둥근 모서리</li>
        <li><strong>Shadow</strong>: 계층적 그림자</li>
      </ul>

      <h2>📱 반응형 Breakpoints</h2>
      <ul>
        <li><strong>Mobile</strong>: 375px (기준)</li>
        <li><strong>Tablet</strong>: 768px</li>
        <li><strong>Desktop</strong>: 1024px (WebView 최대)</li>
      </ul>

      <h2>♿️ 접근성</h2>
      <p>모든 컴포넌트는 WCAG 2.1 AA 기준을 준수합니다:</p>
      <ul>
        <li>키보드 네비게이션</li>
        <li>스크린 리더 호환</li>
        <li>ARIA 속성 적용</li>
        <li>적절한 color contrast</li>
      </ul>

      <h2>💻 사용 방법</h2>
      <pre style={{
        background: "#f5f5f5",
        padding: "1rem",
        borderRadius: "8px",
        overflow: "auto",
      }}>
{`import { Button, Input, Badge } from "@/components/primitives";

export default function Example() {
  return (
    <div>
      <Badge variant="primary">New</Badge>
      <Input label="Email" type="email" required />
      <Button variant="primary">Submit</Button>
    </div>
  );
}`}
      </pre>

      <h2>📖 추가 문서</h2>
      <p>프로젝트 루트의 다음 문서를 참고하세요:</p>
      <ul>
        <li><code>DESIGN_SYSTEM.md</code> - 전체 디자인 시스템 가이드</li>
        <li><code>BUILD_CONFIGURATION.md</code> - 빌드 설정 가이드</li>
        <li><code>src/components/README.md</code> - 컴포넌트 작성 규칙</li>
      </ul>

      <hr style={{ margin: "2rem 0", border: "none", borderTop: "1px solid #e0e0e0" }} />
      
      <p>왼쪽 사이드바에서 각 컴포넌트의 스토리를 탐색해보세요! 🚀</p>
    </div>
  ),
};
