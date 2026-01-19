import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  // Co-location 방식: 컴포넌트 폴더 내의 stories 파일 자동 탐색
  stories: [
    "../src/stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@chromatic-com/storybook",
  ],
  
  framework: {
    name: "@storybook/nextjs-vite",
    options: {
      builder: {
        useSWC: true,
      },
    },
  },
  
  docs: {
    autodocs: "tag",
  },
  
  typescript: {
    reactDocgen: "react-docgen-typescript",
    check: false,
  },
  
  core: {
    disableTelemetry: true,
  },
  
  viteFinal: async (config) => {
    // Vite 설정 최적화
    if (config.resolve) {
      config.resolve.alias = {
        ...config.resolve.alias,
      };
    }
    
    return config;
  },
};

export default config;
