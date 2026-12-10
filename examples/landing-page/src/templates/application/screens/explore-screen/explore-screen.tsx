import { Chip, Text, TextField } from 'benquerer-ds';
import { LayoutGrid, Scissors, Sparkles } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { Post } from '../../../../data/demo-posts';
import { PostCards } from '../../components/post-cards/post-cards';
import { ScreenHeader } from '../../components/screen-header';
import screenLayout from '../../screen-layout.module.css';
import styles from './explore-screen.module.css';

export type ExploreCategory = 'all' | Post['category'];

const categories = [
  { id: 'all', label: 'Tudo', Icon: LayoutGrid },
  { id: 'crochet', label: 'Crochê', Icon: Scissors },
  { id: 'nails', label: 'Unhas', Icon: Sparkles },
] as const;

export function ExploreScreen({
  search,
  onSearch,
  category,
  onCategory,
  posts,
  onOpenPost,
}: {
  search: string;
  onSearch: (value: string) => void;
  category: ExploreCategory;
  onCategory: (value: ExploreCategory) => void;
  posts: readonly Post[];
  onOpenPost: (event: MouseEvent<HTMLAnchorElement>, post: Post) => void;
}) {
  const query = search.trim().toLocaleLowerCase('pt-BR');
  const matches = posts.filter(
    (post) =>
      (category === 'all' || post.category === category) &&
      `${post.creator.name} ${post.caption}`
        .toLocaleLowerCase('pt-BR')
        .includes(query),
  );

  return (
    <section className={screenLayout.view}>
      <ScreenHeader title="Explorar" />
      <div className={screenLayout.simple}>
        <TextField
          label="Buscar publicações"
          type="search"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
        />
        <section className={styles.categories} aria-labelledby="categories">
          <Text as="h2" variant="title-md" id="categories">
            Categorias
          </Text>
          <div
            className={styles.filters}
            role="group"
            aria-label="Filtrar por categoria"
          >
            {categories.map(({ id, label, Icon }) => (
              <Chip
                key={id}
                type="filter"
                pressed={category === id}
                onPressedChange={() => onCategory(id)}
              >
                <Icon aria-hidden="true" />
                {label}
              </Chip>
            ))}
          </div>
        </section>
        <PostCards
          posts={matches}
          onSelect={onOpenPost}
          empty={<Text tone="secondary">Nenhuma publicação encontrada.</Text>}
        />
      </div>
    </section>
  );
}
