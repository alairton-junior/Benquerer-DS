import { Avatar, Text } from 'benquerer-ds';
import { asset } from '../../../../assets/asset-url';
import type { Post } from '../../../../data/demo-posts';
import styles from './profile-layout.module.css';

const number = new Intl.NumberFormat('pt-BR');

export function ProfileSummary({ profile }: { profile: Post['creator'] }) {
  return (
    <header className={styles.summary}>
      <Avatar
        size="xl"
        name={profile.name}
        initials={profile.initials}
        src={asset(profile.avatar)}
        className={styles.portrait}
        aria-hidden="true"
      />
      <div className={styles.identity}>
        <Text as="h2" variant="title-lg" tone="inherit">
          {profile.name}
        </Text>
        <Text variant="body-sm" tone="inherit">
          {profile.bio}
        </Text>
      </div>
      <dl className={styles.metrics}>
        <div>
          <dt>Seguidores</dt>
          <dd>
            <Text as="span" variant="title-md" tone="inherit">
              {number.format(profile.followers)}
            </Text>
          </dd>
        </div>
        <div>
          <dt>Seguindo</dt>
          <dd>
            <Text as="span" variant="title-md" tone="inherit">
              {number.format(profile.following)}
            </Text>
          </dd>
        </div>
      </dl>
    </header>
  );
}
