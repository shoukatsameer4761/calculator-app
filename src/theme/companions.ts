import type { CompanionId } from '@/store/AppStore';

export const companions: { id: CompanionId; name: string; bird: string; hello: string }[] = [
  { id: 'sparrow', name: 'Pip', bird: '🐦', hello: 'Ready for a little math?' },
  { id: 'owl', name: 'Hoot', bird: '🦉', hello: 'Let’s figure it out together.' },
  { id: 'chick', name: 'Sunny', bird: '🐤', hello: 'Let’s make numbers fun!' },
];

export function getCompanion(id: CompanionId) {
  return companions.find((companion) => companion.id === id) ?? companions[0];
}
