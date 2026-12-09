import {
  ChevronRight,
  Eye,
  Globe,
  SlidersHorizontal,
  ThumbsDown,
  Users,
  X,
} from 'lucide-react';
import { Dialog } from 'radix-ui';
import { useRef } from 'react';
import { IconButton } from '../IconButton/IconButton.js';
import { Text } from '../Text/Text.js';
import { SafetyDialog } from './SafetyDialog.js';
import type { SafetyDialogProps } from './SafetyDialog.js';
import styles from './Safety.module.css';

const reasonIcons = { following: Users, activity: Eye, trending: Globe };
const controls = {
  showLess: { icon: ThumbsDown, label: 'Ver menos disso' },
  useUnpersonalizedFeed: {
    icon: SlidersHorizontal,
    label: 'Usar feed não personalizado',
  },
  viewData: { icon: Eye, label: 'Ver dados usados' },
};

export interface RecommendationReason {
  kind: keyof typeof reasonIcons;
  text: string;
}

export interface WhyAmISeeingThisProps extends SafetyDialogProps {
  type?: 'recommended';
  reasons: readonly [RecommendationReason, ...RecommendationReason[]];
  onShowLess: () => void;
  onUseUnpersonalizedFeed: () => void;
  onViewData: () => void;
}

function Control({
  kind,
  onClick,
}: {
  kind: keyof typeof controls;
  onClick: () => void;
}) {
  const { icon: Icon, label } = controls[kind];
  return (
    <Dialog.Close asChild>
      <button type="button" className={styles.controlRow} onClick={onClick}>
        <Icon aria-hidden="true" />
        <Text as="span" tone="inherit">
          {label}
        </Text>
        <ChevronRight className={styles.chevron} aria-hidden="true" />
      </button>
    </Dialog.Close>
  );
}

export function WhyAmISeeingThis({
  type = 'recommended',
  reasons,
  onShowLess,
  onUseUnpersonalizedFeed,
  onViewData,
  ...dialog
}: WhyAmISeeingThisProps) {
  const title = useRef<HTMLHeadingElement>(null);

  return (
    <SafetyDialog
      {...dialog}
      focusTarget={title}
      mode="sheet"
      hasDescription={false}
    >
      <div data-type={type}>
        <header className={styles.sheetHeader}>
          <Dialog.Title asChild>
            <Text
              as="h2"
              variant="title-sm"
              ref={title}
              tabIndex={-1}
              className={styles.focusableHeading}
            >
              Por que estou vendo isso?
            </Text>
          </Dialog.Title>
          <Dialog.Close asChild>
            <IconButton
              size="sm"
              emphasis="tertiary"
              aria-label="Fechar explicação"
              icon={<X />}
            />
          </Dialog.Close>
        </header>
        <Text
          as="h3"
          variant="label-sm"
          tone="secondary"
          className={styles.sectionTitle}
        >
          Motivos
        </Text>
        <ul className={styles.reasons}>
          {reasons.map(({ kind, text }) => {
            const Icon = reasonIcons[kind];
            return (
              <li key={kind + ':' + text} className={styles.reason}>
                <Icon aria-hidden="true" />
                <Text as="span">{text}</Text>
              </li>
            );
          })}
        </ul>
        <div className={styles.controls}>
          <Text
            as="h3"
            variant="label-sm"
            tone="secondary"
            className={styles.sectionTitle}
          >
            Controle
          </Text>
          <Control kind="showLess" onClick={onShowLess} />
          <Control
            kind="useUnpersonalizedFeed"
            onClick={onUseUnpersonalizedFeed}
          />
          <Control kind="viewData" onClick={onViewData} />
        </div>
      </div>
    </SafetyDialog>
  );
}
