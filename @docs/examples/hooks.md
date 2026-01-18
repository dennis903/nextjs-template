# Hook Pattern Example: Global Utilities

This document demonstrates how to implement and use **Global Shared Hooks**. These hooks are generic utilities intended to be used across multiple features and components.

## File Structure context

```bash
src/hooks/
├── useToggle.ts          # Logic Implementation
├── useMediaQuery.ts      # Browser API Interaction
├── useScrollPosition.ts  # Scroll Event Tracking
├── useMounted.ts         # Lifecycle Utility
└── index.ts              # Public Barrel File
```

### Example

```typescript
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
```

### Exports

```typescript
export * from './useToggle';
export * from './useMediaQuery';
export * from './useMounted';
export * from './useScrollPosition';
```
