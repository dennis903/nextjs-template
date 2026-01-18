'use client';

import { useEffect, useRef } from 'react';

/**
 * useMounted
 * @description 컴포넌트가 마운트되었는지 여부를 추적하는 훅입니다.
 * @returns {boolean} - 컴포넌트가 마운트되었는지 여부
 * @example
 * const isMounted = useMounted();
 * console.log(isMounted); // true 또는 false
 */
export const useMounted = (): boolean => {
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
    };
  }, []);

  return isMounted.current;
};
