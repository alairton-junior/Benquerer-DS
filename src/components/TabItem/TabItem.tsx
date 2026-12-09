import { cva } from 'class-variance-authority';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { Text } from '../Text/Text.js';
import styles from './TabItem.module.css';

const tabItem = cva(styles.item, {
  variants: { selected: { true: styles.selected } },
});

type TabItemContent = {
  icon: ReactNode;
  children: ReactNode;
  selected?: boolean;
};
export type TabItemProps = TabItemContent &
  (
    | ({ href: string } & ComponentPropsWithRef<'a'>)
    | ({ href?: never } & ComponentPropsWithRef<'button'>)
  );

export function TabItem(props: TabItemProps) {
  const { icon, children, selected, className, ...attributes } = props;
  const classes = tabItem({ selected, className });
  const content = (
    <>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <Text
        as="span"
        variant="label-sm"
        tone="inherit"
        className={styles.label}
      >
        {children}
      </Text>
    </>
  );

  if (attributes.href !== undefined) {
    return (
      <a
        {...attributes}
        className={classes}
        aria-current={selected ? 'page' : attributes['aria-current']}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...attributes}
      type={attributes.type ?? 'button'}
      className={classes}
      aria-current={selected ? 'page' : attributes['aria-current']}
    >
      {content}
    </button>
  );
}
