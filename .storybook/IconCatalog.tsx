import { useState } from 'react';
import {
  icons,
  Accessibility,
  Bike,
  CircleArrowOutDownLeft,
  CircleArrowOutDownRight,
  CircleArrowOutUpLeft,
  CircleArrowOutUpRight,
  FoldHorizontal,
  FoldVertical,
  Link2,
  Link2Off,
  Navigation2,
  Navigation2Off,
  PersonStanding,
  SquareArrowOutDownLeft,
  SquareArrowOutDownRight,
  SquareArrowOutUpLeft,
  SquareArrowOutUpRight,
  SquareCenterlineDashedHorizontal,
  SquareCenterlineDashedVertical,
  SquareSplitHorizontal,
  SquareSplitVertical,
  TrianglesCenterlineDashedHorizontal,
  TrianglesCenterlineDashedVertical,
  UnfoldHorizontal,
  UnfoldVertical,
  Unlink,
  Unlink2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import groups from './benquerer-icons.json';
import '../src/tokens/foundations.css';
import styles from './icon-catalog.module.css';

const catalog: Record<string, LucideIcon> = {
  ...icons,
  Accessibility,
  Bike,
  CircleArrowOutDownLeft,
  CircleArrowOutDownRight,
  CircleArrowOutUpLeft,
  CircleArrowOutUpRight,
  FoldHorizontal,
  FoldVertical,
  Link2,
  Link2Off,
  Navigation2,
  Navigation2Off,
  PersonStanding,
  SquareArrowOutDownLeft,
  SquareArrowOutDownRight,
  SquareArrowOutUpLeft,
  SquareArrowOutUpRight,
  SquareCenterlineDashedHorizontal,
  SquareCenterlineDashedVertical,
  SquareSplitHorizontal,
  SquareSplitVertical,
  TrianglesCenterlineDashedHorizontal,
  TrianglesCenterlineDashedVertical,
  UnfoldHorizontal,
  UnfoldVertical,
  Unlink,
  Unlink2,
};
const simplify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]/g, '');

export function IconCatalog() {
  const [category, setCategory] = useState(groups[0].label);
  const [query, setQuery] = useState('');
  const group = groups.find(({ label }) => label === category);
  const term = simplify(query);
  const results =
    group?.icons.filter((icon) => simplify(icon).includes(term)) ?? [];

  return (
    <div>
      <div className={styles.filters}>
        <label>
          Categoria
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {groups.map(({ label }) => (
              <option key={label}>{label}</option>
            ))}
          </select>
        </label>
        <label>
          Buscar ícone
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <p role="status">{results.length} ícones na categoria.</p>
      <ul className={styles.catalog} role="list">
        {results.map((icon, index) => {
          const Graphic = catalog[icon];
          return (
            <li key={icon + '-' + index}>
              <Graphic className={styles.icon} aria-hidden="true" />
              <code>{icon}</code>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
