/**
 * 页面加载占位组件 — 用于 React.Suspense fallback
 *
 * 当 lazy 页面组件还未加载完成时显示，
 * 避免白屏，提供加载中的视觉反馈。
 */
export const Loading = () => {
  return (
    <div className="max-w-2xl mx-auto mt-24 text-center">
      <p className="text-gray-400 animate-pulse">Loading...</p>
    </div>
  );
};
