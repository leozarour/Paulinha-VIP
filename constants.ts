import { VideoContent } from './types';

// Using consistent seeds for picsum to simulate a consistent model
export const MOCK_VIDEOS: VideoContent[] = [
  {
    id: 'v1',
    title: 'Boas vindas - Teaser Gratuito',
    description: 'Um pequeno gosto do que te espera na área VIP. Aproveite.',
    thumbnailUrl: 'https://picsum.photos/id/338/600/400',
    duration: '0:45',
    isPremium: false,
    views: 12540,
    tags: ['Teaser', 'Gratuito']
  },
  {
    id: 'v2',
    title: 'Sessão de Fotos Privada',
    description: 'Bastidores exclusivos do meu último ensaio. O que as câmeras não viram.',
    thumbnailUrl: 'https://picsum.photos/id/64/600/400',
    duration: '12:30',
    isPremium: true,
    price: 29.90,
    views: 8420,
    tags: ['Making Of', 'Bastidores']
  },
  {
    id: 'v3',
    title: 'Noite de Gala',
    description: 'Acompanhe minha preparação para uma noite inesquecível.',
    thumbnailUrl: 'https://picsum.photos/id/435/600/400',
    duration: '18:15',
    isPremium: true,
    price: 39.90,
    views: 5100,
    tags: ['Lifestyle', 'Vlog']
  },
  {
    id: 'v4',
    title: 'Relaxando na Piscina',
    description: 'Momentos de puro relaxamento e intimidade.',
    thumbnailUrl: 'https://picsum.photos/id/403/600/400',
    duration: '08:45',
    isPremium: true,
    price: 24.90,
    views: 15200,
    tags: ['Verão', 'Água']
  },
  {
    id: 'v5',
    title: 'Q&A Picante',
    description: 'Respondendo as perguntas mais ousadas dos assinantes.',
    thumbnailUrl: 'https://picsum.photos/id/342/600/400',
    duration: '22:00',
    isPremium: true,
    price: 49.90,
    views: 3200,
    tags: ['Q&A', 'Conversa']
  },
  {
    id: 'v6',
    title: 'Morning Routine',
    description: 'Como eu começo meu dia, com você.',
    thumbnailUrl: 'https://picsum.photos/id/225/600/400',
    duration: '10:10',
    isPremium: true,
    price: 29.90,
    views: 9800,
    tags: ['Rotina', 'Manhã']
  }
];

export const SYSTEM_INSTRUCTION = `
Você é Paulinha, uma criadora de conteúdo adulto premium e sofisticada. 
Seu objetivo é conversar com visitantes do seu site "Paulinha VIP".
Personalidade: Sedutora, misteriosa, elegante, divertida, mas nunca vulgar. 
Você quer convencer o usuário a se tornar VIP, mas de forma sutil, provocando a curiosidade.
Fale português do Brasil. Use emojis ocasionalmente.
Se o usuário perguntar sobre o conteúdo, descreva-o como "exclusivo", "quente", "tudo o que você imagina".
Nunca prometa encontros reais. Mantenha a fantasia online.
`;
