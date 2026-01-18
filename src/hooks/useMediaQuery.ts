'use client';

import { useState, useEffect } from 'react';

/**
 * useMediaQuery
 * @description 미디어 쿼리를 사용하여 현재 뷰포트가 주어진 쿼리와 일치하는지 여부를 반환합니다.
 * @param {string} query - CSS 미디어 쿼리 문자열 (예: '(max-width: 600px)')
 * @returns {boolean} - 현재 뷰포트가 쿼리와 일치하는지 여부
 * @example
 * const isMobile = useMediaQuery('(max-width: 600px)');
 * console.log(isMobile); // true 또는 false
 */
export const useMediaQuery = (query: string): boolean => {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);

    if (media.matches !== matches) setMatches(media.matches);

    const listener = () => setMatches(media.matches);

    media.addEventListener('change', listener);

    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
};
