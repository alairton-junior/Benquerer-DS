import { Badge, Text } from 'benquerer-ds';
import { people } from '../../data/creators';
import { AssetImage } from '../asset-image';
import styles from './creator-cards.module.css';

export function CreatorCards({
  className,
  compact = false,
}: {
  className: string;
  compact?: boolean;
}) {
  return (
    <div className={className}>
      {people.map((person) => (
        <article
          className={styles.person}
          data-compact={compact || undefined}
          key={person.name}
        >
          <div className={styles.portrait} data-role={person.color}>
            <AssetImage
              name={person.image}
              loading={compact ? 'eager' : 'lazy'}
            />
          </div>
          <Badge className={styles.personRole} color={person.color}>
            {person.role}
          </Badge>
          <Text
            as={compact ? 'h2' : 'h3'}
            variant={compact ? 'title-sm' : 'heading-h4'}
          >
            {person.name}
          </Text>
          <Text tone="secondary" variant={compact ? 'body-sm' : 'body-md'}>
            {person.description}
          </Text>
        </article>
      ))}
    </div>
  );
}
