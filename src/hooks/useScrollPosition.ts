import { useEffect, useRef, useState } from 'react';

/**
 * useScrollPosition
 * @description 현재 스크롤 위치와 스크롤 방향을 추적하는 훅입니다.
 * @example
 * const { scrollY, direction } = useScrollPosition();
 * console.log(scrollY); // 현재 스크롤 위치 (px 단위)
 * console.log(direction); // 'up' 또는 'down' (스크롤 방향)
 * @returns { { scrollY: number; direction: 'up' | 'down' | null; } }
 */
export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);
  const [direction, setDirection] = useState<'up' | 'down' | null>(null);
  const prevY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrollY(currentY);

      setDirection(currentY > prevY.current ? 'down' : 'up');
      prevY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { scrollY, direction };
};
