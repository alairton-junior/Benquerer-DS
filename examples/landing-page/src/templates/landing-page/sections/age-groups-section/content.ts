export const ageGroups = [
  {
    range: '12 a 15 anos',
    title: 'Proteção máxima',
    tone: 'protected',
    rules: [
      'Conta vinculada a um responsável',
      'Perfil privado e mensagens de desconhecidos bloqueadas',
      'Controle para pausar os vídeos e anúncios direcionados desativados',
    ],
  },
  {
    range: '16 e 17 anos',
    title: 'Autonomia com aviso',
    tone: 'shield',
    rules: [
      'Proteções ligadas por padrão',
      'Mudanças explicam o que fica exposto',
      'Silêncio à noite e lembrete de pausa ligados',
    ],
  },
  {
    range: '18 anos ou mais',
    title: 'Escolha livre',
    tone: 'info',
    rules: [
      'A pessoa decide cada ajuste',
      'Opções protetivas sugeridas no cadastro',
      'Denúncia e transparência iguais para todos',
    ],
  },
];
