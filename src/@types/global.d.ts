/**
 * 全局类型声明
 *
 * 覆盖非标准模块导入和 Node 环境变量类型,
 * 让 TypeScript 能正确推断 import '*.scss'、import '*.svg' 等语句。
 */

/* ============================== CSS Modules ============================== */

declare module '*.module.scss' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

/* ============================== 图片资源 ================================= */

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.gif' {
  const src: string;
  export default src;
}

declare module '*.webp' {
  const src: string;
  export default src;
}

/* ============================== SVG (双模式) ============================== */

declare module '*.svg' {
  import type { FC, SVGProps } from 'react';
  /** 作为 React 组件导入: import { ReactComponent } from './icon.svg' */
  export const ReactComponent: FC<SVGProps<SVGSVGElement>>;
  /** 作为 URL 字符串导入: import iconUrl from './icon.svg' */
  const src: string;
  export default src;
}

/* ============================== 字体资源 ================================= */

declare module '*.woff' {
  const src: string;
  export default src;
}

declare module '*.woff2' {
  const src: string;
  export default src;
}

/* ============================== 环境变量 ================================= */

declare namespace NodeJS {
  interface ProcessEnv {
    /** 运行环境 — webpack mode 自动注入，必填 */
    NODE_ENV: 'development' | 'production';
    /** API 基础地址 (from .env) */
    API_BASE_URL: string;
    /** 应用标题 (from .env) */
    APP_TITLE: string;
    /** 开发代理目标 — webpack devServer 代理目标地址 */
    PROXY_TARGET?: string;
  }
}
