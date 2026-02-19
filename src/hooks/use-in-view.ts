"use client";

import { useEffect, useState, useRef, RefObject } from 'react';

export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.2,
  root = null,
  rootMargin = "0px"
}: IntersectionObserverInit = {}): [RefObject<T | null>, boolean] {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.disconnect();
      }
    }, { threshold, root, rootMargin });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, root, rootMargin]);

  return [ref, isInView];
}
