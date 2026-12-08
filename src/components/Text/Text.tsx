import { createElement } from 'react';
import type { ComponentPropsWithRef } from 'react';
import type { TextVariant } from './text-variants.js';
import styles from './Text.module.css';

export type TextElement =
  | 'p'
  | 'span'
  | 'div'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'label'
  | 'code'
  | 'small'
  | 'strong'
  | 'em';

export type TextTone = 'primary' | 'secondary' | 'muted' | 'inherit';

export type TextProps<T extends TextElement = 'p'> = {
  as?: T;
  variant?: TextVariant;
  tone?: TextTone;
} & Omit<ComponentPropsWithRef<NoInfer<T>>, 'as' | 'variant' | 'tone'>;

export function Text<T extends TextElement = 'p'>({
  as,
  variant = 'body-md',
  tone = 'primary',
  className,
  ...props
}: TextProps<T>) {
  return createElement(as ?? 'p', {
    ...props,
    className: className ? styles.text + ' ' + className : styles.text,
    'data-variant': variant,
    'data-tone': tone,
  });
}
