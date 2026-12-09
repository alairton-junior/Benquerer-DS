import { TabItem } from 'benquerer-ds';
import { Bell, CirclePlay, CirclePlus, Search, User } from 'lucide-react';
import styles from './application-navigation.module.css';

const navigation = [
  ['feed', 'Início', CirclePlay],
  ['explore', 'Explorar', Search],
  ['create', 'Criar', CirclePlus],
  ['notices', 'Avisos', Bell],
  ['profile', 'Perfil', User],
] as const;
export type Tab = (typeof navigation)[number][0];

export function ApplicationNavigation({
  activeTab,
  onSelect,
}: {
  activeTab: Tab | 'onboarding';
  onSelect?: (tab: Tab) => void;
}) {
  return (
    <nav
      className={styles.nav}
      aria-label="Navegação da aplicação"
      inert={!onSelect}
    >
      {navigation.map(([tab, label, Icon]) => (
        <TabItem
          key={tab}
          selected={activeTab === tab}
          icon={<Icon />}
          onClick={onSelect && (() => onSelect(tab))}
        >
          {label}
        </TabItem>
      ))}
    </nav>
  );
}
