const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const ForkTsCheckerWebpackPlugin = require('fork-ts-checker-webpack-plugin');
const DotenvWebpack = require('dotenv-webpack');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

/**
 * Webpack 公共配置
 * @param {'development'|'production'} mode — 构建模式
 * @returns {import('webpack').Configuration}
 */
module.exports = (mode) => {
  const isProduction = mode === 'production';

  /** 大项目多进程 sass-loader (生产模式启用，开发模式用默认单进程更快) */
  const maybeThreadLoader = isProduction
    ? [{ loader: 'thread-loader', options: { workers: 2, poolTimeout: 2000 } }]
    : [];

  return {
    entry: path.resolve(__dirname, '../src/index.tsx'),

    output: {
      path: path.resolve(__dirname, '../dist'),
      publicPath: '/',
      clean: true,
    },

    resolve: {
      extensions: ['.ts', '.tsx', '.js', '.jsx'],
      alias: {
        '@': path.resolve(__dirname, '../src'),
      },
    },

    module: {
      rules: [
        /* ---------- JS / TS (esbuild-loader) ---------- */
        {
          test: /\.[jt]sx?$/,
          exclude: /node_modules/,
          loader: 'esbuild-loader',
          options: {
            target: 'es2020',
            tsconfig: path.resolve(__dirname, '../tsconfig.json'),
          },
        },

        /* ---------- SCSS / CSS + Tailwind + CSS Modules ---------- */
        {
          test: /\.s[ac]ss$/,
          exclude: /\.module\.s[ac]ss$/,
          // 生产模式: thread-loader 将 sass-loader 放入 worker 池并行编译
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
            'postcss-loader',
            ...maybeThreadLoader,
            'sass-loader',
          ],
        },
        // CSS Modules (.module.scss / .module.css)
        {
          test: /\.module\.s[ac]ss$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            {
              loader: 'css-loader',
              options: {
                modules: {
                  localIdentName: isProduction
                    ? '[hash:base64:8]'
                    : '[name]__[local]--[hash:base64:5]',
                  exportLocalsConvention: 'camelCaseOnly',
                },
              },
            },
            'postcss-loader',
            ...maybeThreadLoader,
            'sass-loader',
          ],
        },
        // Plain CSS fallback
        {
          test: /\.css$/,
          use: [
            isProduction ? MiniCssExtractPlugin.loader : 'style-loader',
            'css-loader',
            'postcss-loader',
          ],
        },

        /* ---------- 静态资源 (Webpack 5 Asset Modules) ---------- */
        {
          test: /\.(png|jpe?g|gif|webp)$/i,
          type: 'asset',
          parser: {
            dataUrlCondition: {
              /** 小于 8KB 的文件内联为 base64 */
              maxSize: 8 * 1024,
            },
          },
          generator: {
            filename: 'images/[name].[hash:8][ext]',
          },
        },
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'fonts/[name].[hash:8][ext]',
          },
        },

        /* ---------- SVG — @svgr/webpack (可作 React 组件导入) ---------- */
        {
          test: /\.svg$/,
          issuer: /\.[jt]sx?$/,
          use: [
            {
              loader: '@svgr/webpack',
              options: { svgo: true, titleProp: true, ref: true },
            },
          ],
        },
      ],
    },

    plugins: [
      /* HTML 模板 */
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, '../public/index.html'),
        favicon: false,
      }),

      /* TypeScript 类型检查 — 独立进程，不阻塞构建 */
      new ForkTsCheckerWebpackPlugin({
        typescript: {
          configFile: path.resolve(__dirname, '../tsconfig.json'),
        },
      }),

      /* 静态资源复制 — manifest.json 等 PWA 相关文件 */
      new CopyWebpackPlugin({
        patterns: [{ from: 'public/manifest.json', to: 'manifest.json' }],
      }),

      /* 环境变量 — 按 .env 文件 + mode 注入 */
      new DotenvWebpack({
        path: path.resolve(__dirname, `../.env.${mode}`),
        defaults: path.resolve(__dirname, '../.env'),
        systemvars: true,
      }),
    ],

    /** 减少 resolve 请求的模块，加速打包 */
    resolveLoader: {
      modules: ['node_modules'],
    },
  };
};
