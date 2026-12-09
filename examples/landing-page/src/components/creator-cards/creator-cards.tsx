import { Badge, Text } from 'benquerer-ds';
import { people } from '../../data/creators';
import { AssetImage } from '../asset-image';
import styles from './creator-cards.module.css';

export function CreatorCards({ className }: { className: string }) {
  return (
    <div className={className}>
      {people.map((person) => (
        <article className={styles.person} key={person.name}>
          <div className={styles.portrait} data-role={person.color}>
            <AssetImage name={person.image} loading="lazy" />
          </div>
          <Badge className={styles.personRole} color={person.color}>
            {person.role}
          </Badge>
          <Text as="h3" variant="heading-h4">
            {person.name}
          </Text>
          <Text tone="secondary">{person.description}</Text>
        </article>
      ))}
    </div>
  );
}
