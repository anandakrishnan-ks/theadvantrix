import type { MediaKey } from '@/lib/media';

export const films: Array<{ title: string; category: string; media: MediaKey }> = [
  { title: 'Falooda Nation', category: 'Advertising film', media: 'production/sm-falooda' },
  { title: 'The Muffin House — Onam', category: 'Social content', media: 'production/sm-muffin' },
  { title: 'Luka’s Baptism', category: 'Film', media: 'production/sm-lukas' },
  { title: 'RAD Fitness', category: 'Brand film', media: 'production/sm-rad' },
  { title: 'Koilon Nuts', category: 'Product film', media: 'production/sm-koilon' },
  { title: 'Diya Krishna — Aranyavedha', category: 'Cinematic campaign', media: 'production/sm-diya' },
  { title: 'InLife', category: 'Corporate film', media: 'production/sm-inlife' },
];

export const filmProcess: Array<{ step: string; title: string; body: string; media: MediaKey }> = [
  { step: '01', title: 'The idea', body: 'Every film starts with one clear thought about your audience.', media: 'production/sm-idea' },
  { step: '02', title: 'The frame', body: 'Look, light and lens chosen to carry that idea.', media: 'production/sm-frame' },
  { step: '03', title: 'The production', body: 'A full crew on set — direction, camera, light and sound.', media: 'production/sm-production' },
  { step: '04', title: 'The film', body: 'Edit, colour and sound, cut for every screen it lives on.', media: 'production/sm-film' },
];
