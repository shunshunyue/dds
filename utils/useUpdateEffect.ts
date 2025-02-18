import { useEffect, useRef } from 'react';

function useUpdateEffect(effect: React.EffectCallback, dependencies: any[]) {
  const isInitialMount = useRef(true);  // 用来跟踪是否是首次渲染

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;  // 标记首次渲染完成
    } else {
      effect();  // 依赖变化时执行传入的 effect
    }
  }, dependencies);  // 依赖项发生变化时执行
}

export default useUpdateEffect;