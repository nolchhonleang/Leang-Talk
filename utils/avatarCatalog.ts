import { AvatarStyle } from '../types';

export interface AvatarCatalogEntry {
  style: AvatarStyle;
  label: string;
  emoji: string;
}

/** All selectable avatar animals — order is display order in the picker. */
export const AVATAR_CATALOG: AvatarCatalogEntry[] = [
  { style: AvatarStyle.CAT, label: 'Cat', emoji: '🐱' },
  { style: AvatarStyle.DOG, label: 'Dog', emoji: '🐶' },
  { style: AvatarStyle.FOX, label: 'Fox', emoji: '🦊' },
  { style: AvatarStyle.WOLF, label: 'Wolf', emoji: '🐺' },
  { style: AvatarStyle.RABBIT, label: 'Rabbit', emoji: '🐰' },
  { style: AvatarStyle.HAMSTER, label: 'Hamster', emoji: '🐹' },
  { style: AvatarStyle.BEAR, label: 'Bear', emoji: '🐻' },
  { style: AvatarStyle.PANDA, label: 'Panda', emoji: '🐼' },
  { style: AvatarStyle.KOALA, label: 'Koala', emoji: '🐨' },
  { style: AvatarStyle.MONKEY, label: 'Monkey', emoji: '🐵' },
  { style: AvatarStyle.TIGER, label: 'Tiger', emoji: '🐯' },
  { style: AvatarStyle.LION, label: 'Lion', emoji: '🦁' },
  { style: AvatarStyle.PIG, label: 'Pig', emoji: '🐷' },
  { style: AvatarStyle.COW, label: 'Cow', emoji: '🐮' },
  { style: AvatarStyle.SHEEP, label: 'Sheep', emoji: '🐑' },
  { style: AvatarStyle.DEER, label: 'Deer', emoji: '🦌' },
  { style: AvatarStyle.ELEPHANT, label: 'Elephant', emoji: '🐘' },
  { style: AvatarStyle.OWL, label: 'Owl', emoji: '🦉' },
  { style: AvatarStyle.PENGUIN, label: 'Penguin', emoji: '🐧' },
  { style: AvatarStyle.DUCK, label: 'Duck', emoji: '🦆' },
  { style: AvatarStyle.FROG, label: 'Frog', emoji: '🐸' },
  { style: AvatarStyle.DRAGON, label: 'Dragon', emoji: '🐉' },
  { style: AvatarStyle.UNICORN, label: 'Unicorn', emoji: '🦄' },
];

export function getAvatarEmoji(style: AvatarStyle): string {
  return AVATAR_CATALOG.find((a) => a.style === style)?.emoji ?? '🙂';
}

export function getAvatarLabel(style: AvatarStyle): string {
  return AVATAR_CATALOG.find((a) => a.style === style)?.label ?? style;
}
