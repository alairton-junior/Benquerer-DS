import {
  BookOpen,
  Boxes,
  ClipboardCheck,
  CodeXml,
  FileText,
  Globe,
  PencilRuler,
  Presentation,
  Smartphone,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { links } from '../../config/links';
import type { Theme } from '../../hooks/use-theme';

const figmaFile =
  'https://www.figma.com/design/07EwYKTYUIq3DxC51qn8kP/Zelo---DS';

export interface DeliveryLink {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  tone?: 'lilac' | 'aqua' | 'lime';
}

export function getExperienceLinks(theme: Theme): DeliveryLink[] {
  return [
    {
      title: 'Storybook',
      description: 'Explore os componentes, seus estados e os tokens.',
      href: links.storybook,
      icon: BookOpen,
      tone: 'lilac',
    },
    {
      title: 'Landing page',
      description: 'Conheça o Benquerer e veja a prévia do feed.',
      href: `./?theme=${theme}`,
      icon: Globe,
      tone: 'aqua',
    },
    {
      title: 'Testar a aplicação',
      description: 'Experimente o feed e as ações de segurança.',
      href: `./aplicacao.html?theme=${theme}`,
      icon: Smartphone,
      tone: 'lime',
    },
  ];
}

export const designAndCodeLinks: readonly DeliveryLink[] = [
  {
    title: 'Design system no Figma',
    description: 'Consulte as fundações, as variáveis e os componentes.',
    href: figmaFile,
    icon: PencilRuler,
  },
  {
    title: 'Protótipo no Figma',
    description: 'Veja as telas e os fluxos da aplicação.',
    href: `${figmaFile}?node-id=645-2`,
    icon: Smartphone,
  },
  {
    title: 'Repositório no GitHub',
    description: 'Acesse o código, a documentação e o histórico.',
    href: links.github,
    icon: CodeXml,
  },
  {
    title: 'Pacote no npm',
    description: 'Instale a biblioteca React benquerer-ds.',
    href: 'https://www.npmjs.com/package/benquerer-ds',
    icon: Boxes,
  },
  {
    title: 'Pitch',
    description: 'Veja a apresentação do problema e da solução.',
    href: `${figmaFile}?node-id=714-2`,
    icon: Presentation,
  },
  {
    title: 'Critérios do desafio',
    description: 'Consulte os critérios e as evidências da entrega.',
    href: `${figmaFile}?node-id=716-1733`,
    icon: ClipboardCheck,
  },
  {
    title: 'Paridade Figma e código',
    description:
      'Confira a correspondência entre variantes, propriedades e tokens.',
    href: `${links.github}/blob/main/docs/figma-parity.md`,
    icon: FileText,
  },
  {
    title: 'Equipe e contribuições',
    description: 'Veja como design e desenvolvimento dividiram o trabalho.',
    href: `${figmaFile}?node-id=720-2`,
    icon: Users,
  },
  {
    title: 'Referências',
    description: 'Acesse as fontes de pesquisa e segurança por design.',
    href: `${figmaFile}?node-id=472-32`,
    icon: FileText,
  },
];
