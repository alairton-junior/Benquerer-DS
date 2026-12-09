import { TextField } from 'benquerer-ds';
import { ScreenHeader } from '../../components/screen-header';
import type { ReactNode } from 'react';
import screenLayout from '../../screen-layout.module.css';

export function ExploreScreen({
  search,
  onSearch,
  cards,
}: {
  search: string;
  onSearch: (value: string) => void;
  cards: ReactNode;
}) {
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
        {cards}
      </div>
    </section>
  );
}
