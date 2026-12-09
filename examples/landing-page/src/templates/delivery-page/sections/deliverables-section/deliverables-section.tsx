import { Text } from 'benquerer-ds';
import { ArrowUpRight } from 'lucide-react';
import type { DeliveryLink } from '../../content';
import layout from '../../delivery-page.module.css';
import styles from './deliverables-section.module.css';

export function DeliverablesSection({
  id,
  title,
  links,
  featured,
}: {
  id: string;
  title: string;
  links: readonly DeliveryLink[];
  featured?: boolean;
}) {
  return (
    <section
      id={id}
      className={layout.container}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
    >
      <Text as="h2" variant="heading-h2" id={`${id}-title`}>
        {title}
      </Text>
      <ul
        className={featured ? `${styles.grid} ${styles.featured}` : styles.grid}
      >
        {links.map(({ title, description, href, icon: Icon, tone }) => (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noopener"
              className={styles.tile}
              data-tone={tone}
              aria-label={`${title} (abre em nova aba)`}
            >
              <div className={styles.icons}>
                <span className={styles.tileIcon}>
                  <Icon size={24} aria-hidden="true" />
                </span>
                <ArrowUpRight size={20} aria-hidden="true" />
              </div>
              <div className={styles.tileCopy}>
                <Text as="h3" variant="title-md" tone="inherit">
                  {title}
                </Text>
                <Text variant="body-sm" tone="inherit">
                  {description}
                </Text>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
