'use client';

import { useState, useCallback } from 'react';

export const useToggle = (init = false) => {
  const [open, setOpen] = useState(init);
  const toggle = useCallback(() => setOpen((v) => !v), []);

  return {
    open,
    setOpen,
    toggle,
  };
};
