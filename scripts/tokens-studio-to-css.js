import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const tokensJsonPath = path.resolve(__dirname, '../converted/tokens-studio.json');
const outputCssPath = path.resolve(__dirname, '../converted/globals-converted.css');

/**
 * Tokens Studio 변수명을 CSS 변수명으로 변환
 * color/primary/500 → --color-primary-500
 */
function toCssVarName(tokenName) {
  return `--${tokenName.replace(/\//g, '-')}`;
}

/**
 * 숫자를 적절한 CSS 단위로 변환
 */
function numberToUnit(tokenName, value) {
  const numValue = Number(value);
  
  // font-weight, line-height, z-index는 단위 없음
  if (
    tokenName.includes('font/weight') ||
    tokenName.includes('line/height') ||
    tokenName.includes('z/index')
  ) {
    return String(numValue);
  }
  
  // font-size는 rem으로 변환 (px / 16)
  if (tokenName.includes('font/size')) {
    const remValue = numValue / 16;
    return `${remValue}rem`;
  }
  
  // spacing, padding, gap, radius는 rem으로 변환 (px / 16)
  if (
    tokenName.includes('spacing') ||
    tokenName.includes('padding') ||
    tokenName.includes('gap') ||
    tokenName.includes('radius')
  ) {
    if (numValue === 0) return '0';
    if (numValue === 9999) return '9999px'; // radius-full
    
    const remValue = numValue / 16;
    return `${remValue}rem`;
  }
  
  // 기본값
  return String(numValue);
}

/**
 * 주석 추가 (px 값 표시)
 */
function getComment(tokenName, value) {
  const numValue = Number(value);
  
  // font-size, spacing, padding, gap, radius에만 px 주석 추가
  if (
    (tokenName.includes('font/size') ||
     tokenName.includes('spacing') ||
     tokenName.includes('padding') ||
     tokenName.includes('gap') ||
     tokenName.includes('radius')) &&
    numValue > 0 &&
    numValue !== 9999
  ) {
    return `    /* ${numValue}px */`;
  }
  
  return '';
}

/**
 * CSS Variables 생성
 */
function generateCssVariables(variables, mode = 'light') {
  const cssVars = [];
  
  // 변수를 카테고리별로 그룹화
  const grouped = {
    'color-gray': [],
    'color-primary': [],
    'color-success': [],
    'color-warning': [],
    'color-error': [],
    'background': [],
    'text': [],
    'border': [],
    'icon': [],
    'surface': [],
    'font-family': [],
    'font-size': [],
    'line-height': [],
    'font-weight': [],
    'padding': [],
    'gap': [],
    'spacing': [],
    'radius': [],
    'shadow': [],
    'z-index': [],
    'transition': [],
  };
  
  // 변수 분류
  for (const [tokenName, tokenData] of Object.entries(variables)) {
    const cssVarName = toCssVarName(tokenName);
    const value = tokenData.values[mode];
    
    let cssValue;
    if (tokenData.type === 'color') {
      cssValue = value;
    } else {
      cssValue = numberToUnit(tokenName, value);
    }
    
    const comment = getComment(tokenName, value);
    const line = `  ${cssVarName}: ${cssValue};${comment}`;
    
    // 카테고리 결정
    if (tokenName.startsWith('color/gray')) {
      grouped['color-gray'].push(line);
    } else if (tokenName.startsWith('color/primary')) {
      grouped['color-primary'].push(line);
    } else if (tokenName.startsWith('color/success')) {
      grouped['color-success'].push(line);
    } else if (tokenName.startsWith('color/warning')) {
      grouped['color-warning'].push(line);
    } else if (tokenName.startsWith('color/error')) {
      grouped['color-error'].push(line);
    } else if (tokenName.startsWith('background')) {
      grouped['background'].push(line);
    } else if (tokenName.startsWith('text')) {
      grouped['text'].push(line);
    } else if (tokenName.startsWith('border')) {
      grouped['border'].push(line);
    } else if (tokenName.startsWith('icon')) {
      grouped['icon'].push(line);
    } else if (tokenName.startsWith('surface')) {
      grouped['surface'].push(line);
    } else if (tokenName.startsWith('font/size')) {
      grouped['font-size'].push(line);
    } else if (tokenName.startsWith('line/height')) {
      grouped['line-height'].push(line);
    } else if (tokenName.startsWith('font/weight')) {
      grouped['font-weight'].push(line);
    } else if (tokenName.startsWith('padding')) {
      grouped['padding'].push(line);
    } else if (tokenName.startsWith('gap')) {
      grouped['gap'].push(line);
    } else if (tokenName.startsWith('spacing')) {
      grouped['spacing'].push(line);
    } else if (tokenName.startsWith('radius')) {
      grouped['radius'].push(line);
    } else if (tokenName.startsWith('z/index')) {
      grouped['z-index'].push(line);
    }
  }
  
  // CSS 생성
  const sections = [];
  
  // Light Mode 전용 섹션
  if (mode === 'light') {
    if (grouped['color-gray'].length > 0) {
      sections.push('  /* ==================== Color Primitives ==================== */');
      sections.push('  /* Gray Scale */');
      sections.push(...grouped['color-gray']);
      sections.push('');
    }
    
    if (grouped['color-primary'].length > 0) {
      sections.push('  /* Primary Colors */');
      sections.push(...grouped['color-primary']);
      sections.push('');
    }
    
    if (grouped['color-success'].length > 0) {
      sections.push('  /* Success Colors */');
      sections.push(...grouped['color-success']);
      sections.push('');
    }
    
    if (grouped['color-warning'].length > 0) {
      sections.push('  /* Warning Colors */');
      sections.push(...grouped['color-warning']);
      sections.push('');
    }
    
    if (grouped['color-error'].length > 0) {
      sections.push('  /* Error Colors */');
      sections.push(...grouped['color-error']);
      sections.push('');
    }
  }
  
  // Semantic Colors (모든 모드)
  if (grouped['background'].length > 0) {
    if (mode === 'light') {
      sections.push('  /* ==================== Semantic Colors ==================== */');
      sections.push('  /* Background */');
    }
    sections.push(...grouped['background']);
    sections.push('');
  }
  
  if (grouped['text'].length > 0) {
    if (mode === 'light') sections.push('  /* Text */');
    sections.push(...grouped['text']);
    sections.push('');
  }
  
  if (grouped['border'].length > 0) {
    if (mode === 'light') sections.push('  /* Border */');
    sections.push(...grouped['border']);
    sections.push('');
  }
  
  if (grouped['icon'].length > 0) {
    if (mode === 'light') sections.push('  /* Icon */');
    sections.push(...grouped['icon']);
    sections.push('');
  }
  
  if (grouped['surface'].length > 0) {
    if (mode === 'light') sections.push('  /* Surface */');
    sections.push(...grouped['surface']);
    sections.push('');
  }
  
  // Typography (Light Mode만)
  if (mode === 'light') {
    if (grouped['font-size'].length > 0) {
      sections.push('  /* ==================== Typography ==================== */');
      sections.push('  /* Font Size */');
      sections.push(...grouped['font-size']);
      sections.push('');
    }
    
    if (grouped['line-height'].length > 0) {
      sections.push('  /* Line Height */');
      sections.push(...grouped['line-height']);
      sections.push('');
    }
    
    if (grouped['font-weight'].length > 0) {
      sections.push('  /* Font Weight */');
      sections.push(...grouped['font-weight']);
      sections.push('');
    }
    
    if (grouped['padding'].length > 0) {
      sections.push('  /* Padding */');
      sections.push(...grouped['padding']);
      sections.push('');
    }
    
    if (grouped['gap'].length > 0) {
      sections.push('  /* Gap */');
      sections.push(...grouped['gap']);
      sections.push('');
    }
    
    if (grouped['spacing'].length > 0) {
      sections.push('  /* ==================== Spacing (4px based) ==================== */');
      sections.push(...grouped['spacing']);
      sections.push('');
    }
    
    if (grouped['radius'].length > 0) {
      sections.push('  /* ==================== Border Radius ==================== */');
      sections.push(...grouped['radius']);
      sections.push('');
    }
    
    if (grouped['z-index'].length > 0) {
      sections.push('  /* ==================== Z-Index ==================== */');
      sections.push(...grouped['z-index']);
      sections.push('');
    }
  }
  
  return sections.join('\n');
}

/**
 * 전체 CSS 파일 생성
 */
function generateCssFile(tokensData) {
  const collection = tokensData.collections[0];
  const variables = collection.variables;
  
  // Light mode 변수
  const lightVars = generateCssVariables(variables, 'light');
  
  // Dark mode에서 다른 값만 추출
  const darkOnlyVars = {};
  for (const [tokenName, tokenData] of Object.entries(variables)) {
    if (tokenData.values.light !== tokenData.values.dark) {
      darkOnlyVars[tokenName] = tokenData;
    }
  }
  
  const darkVars = Object.keys(darkOnlyVars).length > 0
    ? generateCssVariables(darkOnlyVars, 'dark')
    : '';
  
  // CSS 파일 생성
  const css = `@import "tailwindcss";

/* ============================================
   DESIGN TOKENS - Generated from Tokens Studio
   ============================================ */

:root {
${lightVars}
}

${darkVars ? `/* ==================== Dark Mode ==================== */
@media (prefers-color-scheme: dark) {
  :root {
    /* Semantic Colors - Dark Mode */
${darkVars}
  }
}` : ''}

/* ==================== Tailwind Theme Extension ==================== */
@theme inline {
  /* Color Tokens */
  --color-background: var(--background-primary);
  --color-foreground: var(--text-primary);
  --color-surface: var(--surface-default);
  --color-border: var(--border-default);
  
  /* Semantic Colors */
  --color-primary: var(--color-primary-500);
  --color-primary-foreground: #ffffff;
  --color-secondary: var(--color-gray-600);
  --color-secondary-foreground: #ffffff;
  --color-success: var(--color-success-600);
  --color-success-foreground: #ffffff;
  --color-warning: var(--color-warning-600);
  --color-warning-foreground: #ffffff;
  --color-error: var(--color-error-600);
  --color-error-foreground: #ffffff;
  --color-muted: var(--color-gray-100);
  --color-muted-foreground: var(--color-gray-600);
  --color-accent: var(--color-primary-50);
  --color-accent-foreground: var(--color-primary-900);

  /* Typography */
  --font-sans: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Pretendard", "Malgun Gothic", sans-serif;
  --font-mono: "SF Mono", "Monaco", "Cascadia Code", "Consolas", monospace;

  /* Spacing */
  --spacing-px: 1px;

  /* Border Radius */
  --radius: var(--radius-base);

  /* Breakpoints (WebView optimized) */
  --breakpoint-sm: 375px;  /* Mobile */
  --breakpoint-md: 768px;  /* Tablet */
  --breakpoint-lg: 1024px; /* Desktop (WebView max) */
}

/* ==================== Base Styles ==================== */
* {
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html {
  font-size: 16px;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  padding: 0;
  background-color: var(--background-primary);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: var(--font-size-base);
  line-height: var(--line-height-normal);
  transition: background-color 200ms cubic-bezier(0.4, 0, 0.2, 1), color 200ms cubic-bezier(0.4, 0, 0.2, 1);
}

/* ==================== Accessibility ==================== */
:focus-visible {
  outline: 2px solid var(--border-focus);
  outline-offset: 2px;
}

/* Remove default focus outline for mouse users */
:focus:not(:focus-visible) {
  outline: none;
}

/* ==================== Selection ==================== */
::selection {
  background-color: var(--color-primary-200);
  color: var(--text-primary);
}

/* ==================== Scrollbar (WebKit) ==================== */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: var(--background-tertiary);
}

::-webkit-scrollbar-thumb {
  background: var(--border-default);
  border-radius: var(--radius-full);
}

::-webkit-scrollbar-thumb:hover {
  background: var(--border-hover);
}

/* ==================== Print Styles ==================== */
@media print {
  body {
    background: white;
    color: black;
  }
}
`;
  
  return css;
}

/**
 * 메인 실행
 */
async function main() {
  console.log('🔄 Tokens Studio → CSS 변환 시작...\n');
  
  // 1. JSON 파일 읽기
  console.log(`📖 읽는 중: ${tokensJsonPath}`);
  
  if (!fs.existsSync(tokensJsonPath)) {
    console.error('❌ tokens-studio.json 파일을 찾을 수 없습니다!');
    console.log('   먼저 npm run export:tokens-studio를 실행하세요.');
    process.exit(1);
  }
  
  const tokensData = JSON.parse(fs.readFileSync(tokensJsonPath, 'utf-8'));
  
  // 2. CSS 생성
  console.log('🔄 CSS Variables로 변환 중...');
  const cssContent = generateCssFile(tokensData);
  
  // 3. CSS 파일 저장
  fs.writeFileSync(outputCssPath, cssContent, 'utf-8');
  
  console.log('\n✅ 변환 완료!');
  console.log(`   → ${outputCssPath}\n`);
  
  const collection = tokensData.collections[0];
  console.log('📊 변환된 Tokens:');
  console.log(`   - Total Variables: ${Object.keys(collection.variables).length}개`);
  console.log(`   - Modes: ${collection.modes.join(', ')}\n`);
  
  console.log('💡 다음 단계:');
  console.log('   1. globals-converted.css 파일 확인');
  console.log('   2. 기존 globals.css와 비교');
  console.log('   3. 문제없으면 globals-converted.css → src/app/globals.css로 복사\n');
  
  console.log('⚠️  주의:');
  console.log('   - 기존 globals.css는 백업하세요!');
  console.log('   - Git에서 변경사항을 확인하세요!');
}

main();
