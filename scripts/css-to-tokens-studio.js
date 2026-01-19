import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const globalsCssPath = path.resolve(__dirname, '../src/app/globals.css');
const outputJsonPath = path.resolve(__dirname, '../converted/tokens-studio.json');

/**
 * CSS 파일에서 변수 추출
 */
function parseCssVariables(cssContent) {
  const lightVars = {};
  const darkVars = {};
  
  // :root 블록 추출 (Light mode)
  const rootMatch = cssContent.match(/:root\s*\{([^}]+)\}/s);
  if (rootMatch) {
    const rootContent = rootMatch[1];
    const varMatches = rootContent.matchAll(/--([a-zA-Z0-9-]+):\s*([^;]+);/g);
    
    for (const match of varMatches) {
      const varName = match[1];
      let value = match[2].trim();
      
      // 코멘트 제거
      value = value.replace(/\/\*.*?\*\//g, '').trim();
      
      lightVars[varName] = value;
    }
  }
  
  // Dark mode 블록 추출
  const darkMatch = cssContent.match(/@media\s*\(prefers-color-scheme:\s*dark\)\s*\{[^{]*:root\s*\{([^}]+)\}/s);
  if (darkMatch) {
    const darkContent = darkMatch[1];
    const varMatches = darkContent.matchAll(/--([a-zA-Z0-9-]+):\s*([^;]+);/g);
    
    for (const match of varMatches) {
      const varName = match[1];
      let value = match[2].trim();
      value = value.replace(/\/\*.*?\*\//g, '').trim();
      darkVars[varName] = value;
    }
  }
  
  return { lightVars, darkVars };
}

/**
 * Tokens Studio 변수명으로 변환
 * --color-primary-500 → color/primary/500
 * --spacing-4 → spacing/4
 */
function toTokenName(cssVarName) {
  return cssVarName.replace(/-/g, '/');
}

/**
 * CSS 값이 변수 참조인지 확인
 * var(--color-primary-500) → true
 */
function isVarReference(value) {
  return value.startsWith('var(--');
}

/**
 * RGBA를 Hex8 형식으로 변환
 * rgba(0, 0, 0, 0.5) → #00000080
 */
function rgbaToHex8(rgba) {
  const match = rgba.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!match) return rgba;
  
  const r = parseInt(match[1]);
  const g = parseInt(match[2]);
  const b = parseInt(match[3]);
  const a = match[4] ? parseFloat(match[4]) : 1;
  
  const toHex = (n) => {
    const hex = n.toString(16).padStart(2, '0');
    return hex;
  };
  
  const alphaHex = toHex(Math.round(a * 255));
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}${alphaHex}`;
}

/**
 * 변수 참조를 실제 값으로 해석
 * var(--color-primary-500) → 실제 값 찾기
 */
function resolveVarReference(value, allVars) {
  const match = value.match(/var\(--([a-zA-Z0-9-]+)\)/);
  if (match) {
    const referencedVar = match[1];
    return allVars[referencedVar] || value;
  }
  return value;
}

/**
 * 변수 타입 추론
 * Tokens Studio는 color와 number만 지원
 */
function inferType(varName, value) {
  // Number 타입 먼저 체크 (font-size, text-size 등)
  if (
    varName.includes('font-size') ||
    varName.includes('text-size') ||
    varName.includes('font-weight') ||
    varName.includes('line-height') ||
    varName.includes('spacing') ||
    varName.includes('padding') ||
    varName.includes('gap') ||
    varName.includes('radius') ||
    varName.includes('z-index') ||
    varName.includes('transition')
  ) {
    return 'number';
  }
  
  // Color 타입 체크
  if (
    varName.includes('color') ||
    varName.includes('background') ||
    varName.includes('text-primary') ||
    varName.includes('text-secondary') ||
    varName.includes('text-tertiary') ||
    varName.includes('text-disabled') ||
    varName.includes('text-inverse') ||
    varName.includes('text-link') ||
    varName.includes('border') ||
    varName.includes('surface') ||
    varName.includes('icon') ||
    value.startsWith('#') ||
    value.startsWith('rgb')
  ) {
    return 'color';
  }
  
  // 기본은 number
  return 'number';
}

/**
 * CSS 값을 숫자로 변환 (px, rem 제거)
 * 12px → 12
 * 0.75rem → 12 (1rem = 16px)
 * 9999px → 9999
 */
function valueToNumber(value) {
  const strValue = String(value).trim();
  
  // px 단위
  if (strValue.endsWith('px')) {
    const num = parseFloat(strValue);
    return isNaN(num) ? NaN : num;
  }
  
  // rem 단위 (1rem = 16px)
  if (strValue.endsWith('rem')) {
    const num = parseFloat(strValue) * 16;
    return isNaN(num) ? NaN : num;
  }
  
  // ms 단위 (transition)
  if (strValue.endsWith('ms')) {
    const num = parseFloat(strValue);
    return isNaN(num) ? NaN : num;
  }
  
  // 숫자만 있는 경우
  const num = parseFloat(strValue);
  if (!isNaN(num)) {
    return num;
  }
  
  // 변환 불가
  return NaN;
}

/**
 * Tokens Studio JSON 생성
 */
function generateTokensStudioJson(lightVars, darkVars) {
  const variables = {};
  
  // 먼저 모든 변수를 해석 (재귀적으로)
  const resolvedLightVars = {};
  const resolvedDarkVars = {};
  
  // Light mode 변수 해석
  for (const [cssVarName, value] of Object.entries(lightVars)) {
    let resolvedValue = value;
    let depth = 0;
    const maxDepth = 10; // 무한 루프 방지
    
    while (isVarReference(resolvedValue) && depth < maxDepth) {
      resolvedValue = resolveVarReference(resolvedValue, lightVars);
      depth++;
    }
    
    resolvedLightVars[cssVarName] = resolvedValue;
  }
  
  // Dark mode 변수 해석 (light 변수도 참조 가능)
  for (const [cssVarName, value] of Object.entries(darkVars)) {
    let resolvedValue = value;
    let depth = 0;
    const maxDepth = 10;
    
    while (isVarReference(resolvedValue) && depth < maxDepth) {
      // Dark mode에서 먼저 찾고, 없으면 light에서 찾기
      resolvedValue = resolveVarReference(resolvedValue, { ...lightVars, ...darkVars });
      depth++;
    }
    
    resolvedDarkVars[cssVarName] = resolvedValue;
  }
  
  // JSON 생성
  for (const [cssVarName, lightValue] of Object.entries(resolvedLightVars)) {
    const tokenName = toTokenName(cssVarName);
    const type = inferType(cssVarName, lightValue);
    
    // Dark mode 값 (없으면 light 값 재사용)
    let darkValue = resolvedDarkVars[cssVarName] || lightValue;
    
    let finalLightValue, finalDarkValue;
    
    if (type === 'color') {
      // Color 타입 처리
      // Tokens Studio는 rgba를 지원하지 않으므로 제외
      if (lightValue.includes('rgba') || darkValue.includes('rgba')) {
        continue; // rgba 값은 제외
      }
      
      finalLightValue = lightValue;
      finalDarkValue = darkValue;
      
      // rgb(r, g, b) → #RRGGBB
      if (lightValue.includes('rgb')) {
        const match = lightValue.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        if (match) {
          const r = parseInt(match[1]);
          const g = parseInt(match[2]);
          const b = parseInt(match[3]);
          const toHex = (n) => n.toString(16).padStart(2, '0');
          finalLightValue = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
        }
      }
      
      if (darkValue.includes('rgb')) {
        const match = darkValue.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        if (match) {
          const r = parseInt(match[1]);
          const g = parseInt(match[2]);
          const b = parseInt(match[3]);
          const toHex = (n) => n.toString(16).padStart(2, '0');
          finalDarkValue = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
        }
      }
    } else {
      // Number 타입 처리 (spacing, fontSize, etc.)
      // Shadow는 제외 (복잡한 값)
      if (cssVarName.includes('shadow') || cssVarName.includes('transition')) {
        continue;
      }
      
      const numLight = valueToNumber(lightValue);
      const numDark = valueToNumber(darkValue);
      
      // 유효한 숫자가 아니면 제외
      if (typeof numLight !== 'number' || isNaN(numLight)) {
        continue;
      }
      
      finalLightValue = numLight;
      finalDarkValue = numDark;
    }
    
    variables[tokenName] = {
      type,
      values: {
        light: finalLightValue,
        dark: finalDarkValue,
      },
    };
  }
  
  return {
    collections: [
      {
        name: "Design Tokens",
        modes: ["light", "dark"],
        variables,
      },
    ],
  };
}

/**
 * 메인 실행
 */
async function main() {
  console.log('🎨 CSS Variables → Tokens Studio 변환 시작...\n');
  
  // 1. CSS 파일 읽기
  console.log(`📖 읽는 중: ${globalsCssPath}`);
  const cssContent = fs.readFileSync(globalsCssPath, 'utf-8');
  
  // 2. CSS Variables 추출
  console.log('🔍 CSS Variables 추출 중...');
  const { lightVars, darkVars } = parseCssVariables(cssContent);
  console.log(`   - Light mode: ${Object.keys(lightVars).length}개 변수`);
  console.log(`   - Dark mode: ${Object.keys(darkVars).length}개 변수 (재정의)\n`);
  
  // 3. Tokens Studio JSON 생성
  console.log('🔄 Tokens Studio JSON으로 변환 중...');
  const tokensStudioJson = generateTokensStudioJson(lightVars, darkVars);
  
  // 4. JSON 파일 저장
  fs.writeFileSync(outputJsonPath, JSON.stringify(tokensStudioJson, null, 2), 'utf-8');
  
  console.log('\n✅ 변환 완료!');
  console.log(`   → ${outputJsonPath}\n`);
  
  console.log('📊 생성된 Tokens:');
  console.log(`   - Collections: ${tokensStudioJson.collections.length}개`);
  console.log(`   - Modes: ${tokensStudioJson.collections[0].modes.length}개 (${tokensStudioJson.collections[0].modes.join(', ')})`);
  console.log(`   - Total Variables: ${Object.keys(tokensStudioJson.collections[0].variables).length}개\n`);
  
  console.log('💡 다음 단계:');
  console.log('   1. Figma에서 Tokens Studio (Figma Tokens) 플러그인 설치');
  console.log('      https://www.figma.com/community/plugin/843461159747178978');
  console.log('   2. 플러그인 실행 → Load from file/preset');
  console.log('   3. tokens-studio.json 선택');
  console.log('   4. Import 클릭!\n');
  
  console.log('🎯 장점:');
  console.log('   - Light/Dark 모드 자동 관리');
  console.log('   - Alias 참조 지원 (semantic → primitive)');
  console.log('   - GitHub Sync 가능');
}

main();
