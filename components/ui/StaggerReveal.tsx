'use client';

import {
  Children,
  cloneElement,
  isValidElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';
import { useReveal } from '@/lib/useReveal';
import { cn } from '@/lib/utils';
import styles from './city-page-motion.module.css';

type StaggerChildProps = {
  className?: string;
  style?: CSSProperties;
};

export function StaggerReveal({
  children,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'ul';
}) {
  const { ref, waiting } = useReveal<HTMLElement>();

  return (
    <Tag
      ref={ref as never}
      data-stagger={waiting ? 'wait' : 'shown'}
      className={cn(styles.stagger, className)}
    >
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child;
        const element = child as ReactElement<StaggerChildProps>;
        return cloneElement(element, {
          className: cn(element.props.className, styles.staggerItem),
          style: {
            ...element.props.style,
            '--stagger-index': String(index),
          } as CSSProperties,
        });
      })}
    </Tag>
  );
}
