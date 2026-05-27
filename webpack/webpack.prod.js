const { merge } = require('webpack-merge');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
const { GenerateSW } = require('workbox-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const getCommonConfig = require('./webpack.common');

/**
 * 生产环境配置
 * - CSS 提取为独立文件 + 压缩
 * - JS 压缩 (Terser, drop_console)
 * - Code Splitting (vendor + common chunks)
 * - 文件 contenthash 长缓存
 * - filesystem cache 持久化
 * - gzip 预压缩 (nginx 可直接 serve .gz 文件)
 * - bundle 分析 (--env analyze=true)
 */
module.exports = (env = {}) => {
  const config = merge(getCommonConfig('production'), {
    mode: 'production',

    devtool: 'source-map',

    output: {
      filename: 'js/[name].[contenthash:8].js',
      chunkFilename: 'js/[name].[contenthash:8].chunk.js',
    },

    plugins: [
      /** CSS 提取 — 从 JS 中分离 CSS */
      new MiniCssExtractPlugin({
        filename: 'css/[name].[contenthash:8].css',
        chunkFilename: 'css/[name].[contenthash:8].chunk.css',
      }),

      /** PWA Service Worker — 预缓存构建产物，支持离线访问 */
      new GenerateSW({
        clientsClaim: true,
        skipWaiting: true,
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
      }),

      /** gzip 预压缩 — 仅压缩 >10KB 的文件，生成 .gz 后缀 */
      new CompressionPlugin({
        algorithm: 'gzip',
        filename: '[path][base].gz',
        threshold: 10240,
        minRatio: 0.8,
      }),
    ],

    optimization: {
      minimizer: [
        /** JS 压缩 */
        new TerserPlugin({
          terserOptions: {
            compress: { drop_console: true },
          },
        }),
        /** CSS 压缩 */
        new CssMinimizerPlugin(),
      ],

      /** Code Splitting */
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendor',
            chunks: 'all',
            priority: 10,
          },
          common: {
            minChunks: 2,
            priority: 5,
            reuseExistingChunk: true,
          },
        },
      },
    },

    /** Webpack 5 持久化缓存 */
    cache: {
      type: 'filesystem',
    },

    /** Bundle Size Budget — 超出阈值 CI 报错 */
    performance: {
      maxAssetSize: 300 * 1024, // 单个文件 300KB
      maxEntrypointSize: 500 * 1024, // 入口总大小 500KB
      hints: 'error',
    },
  });

  /** 条件加载 BundleAnalyzer — pnpm run analyze */
  if (env.analyze) {
    config.plugins.push(new BundleAnalyzerPlugin());
  }

  return config;
};
