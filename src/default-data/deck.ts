export type Card = {
  id: string
  number: number,
  suit: 'gold' | 'sword' | 'cup' | 'stick',
  version: 'normal' | 'golden' | 'steel' | 'glass' | 'bonus' | 'mult',
  enhancement: 'normal' | 'foil' | 'holographic' | 'polycromatic'
}

export const suitColors = {
  'gold': 'gold',
  'sword': 'cyan',
  'cup': 'darkblue',
  'stick': 'green'
}

export const defaultDeck: Record<string, Card> = {
  // OROS
  'gold-1': { id: 'gold-1', number: 1, suit: 'gold', version: 'normal', enhancement: 'normal' },
  'gold-2': { id: 'gold-2', number: 2, suit: 'gold', version: 'normal', enhancement: 'normal' },
  'gold-3': { id: 'gold-3', number: 3, suit: 'gold', version: 'normal', enhancement: 'normal' },
  'gold-4': { id: 'gold-4', number: 4, suit: 'gold', version: 'normal', enhancement: 'normal' },
  'gold-5': { id: 'gold-5', number: 5, suit: 'gold', version: 'normal', enhancement: 'normal' },
  'gold-6': { id: 'gold-6', number: 6, suit: 'gold', version: 'normal', enhancement: 'normal' },
  'gold-7': { id: 'gold-7', number: 7, suit: 'gold', version: 'normal', enhancement: 'normal' },
  'gold-10': { id: 'gold-10', number: 10, suit: 'gold', version: 'normal', enhancement: 'normal' },
  'gold-11': { id: 'gold-11', number: 11, suit: 'gold', version: 'normal', enhancement: 'normal' },
  'gold-12': { id: 'gold-12', number: 12, suit: 'gold', version: 'normal', enhancement: 'normal' },

  // COPAS
  'cup-1': { id: 'cup-1', number: 1, suit: 'cup', version: 'normal', enhancement: 'normal' },
  'cup-2': { id: 'cup-2', number: 2, suit: 'cup', version: 'normal', enhancement: 'normal' },
  'cup-3': { id: 'cup-3', number: 3, suit: 'cup', version: 'normal', enhancement: 'normal' },
  'cup-4': { id: 'cup-4', number: 4, suit: 'cup', version: 'normal', enhancement: 'normal' },
  'cup-5': { id: 'cup-5', number: 5, suit: 'cup', version: 'normal', enhancement: 'normal' },
  'cup-6': { id: 'cup-6', number: 6, suit: 'cup', version: 'normal', enhancement: 'normal' },
  'cup-7': { id: 'cup-7', number: 7, suit: 'cup', version: 'normal', enhancement: 'normal' },
  'cup-10': { id: 'cup-10', number: 10, suit: 'cup', version: 'normal', enhancement: 'normal' },
  'cup-11': { id: 'cup-11', number: 11, suit: 'cup', version: 'normal', enhancement: 'normal' },
  'cup-12': { id: 'cup-12', number: 12, suit: 'cup', version: 'normal', enhancement: 'normal' },

  // ESPADAS
  'sword-1': { id: 'sword-1', number: 1, suit: 'sword', version: 'normal', enhancement: 'normal' },
  'sword-2': { id: 'sword-2', number: 2, suit: 'sword', version: 'normal', enhancement: 'normal' },
  'sword-3': { id: 'sword-3', number: 3, suit: 'sword', version: 'normal', enhancement: 'normal' },
  'sword-4': { id: 'sword-4', number: 4, suit: 'sword', version: 'normal', enhancement: 'normal' },
  'sword-5': { id: 'sword-5', number: 5, suit: 'sword', version: 'normal', enhancement: 'normal' },
  'sword-6': { id: 'sword-6', number: 6, suit: 'sword', version: 'normal', enhancement: 'normal' },
  'sword-7': { id: 'sword-7', number: 7, suit: 'sword', version: 'normal', enhancement: 'normal' },
  'sword-10': { id: 'sword-10', number: 10, suit: 'sword', version: 'normal', enhancement: 'normal' },
  'sword-11': { id: 'sword-11', number: 11, suit: 'sword', version: 'normal', enhancement: 'normal' },
  'sword-12': { id: 'sword-12', number: 12, suit: 'sword', version: 'normal', enhancement: 'normal' },

  // BASTOS
  'stick-1': { id: 'stick-1', number: 1, suit: 'stick', version: 'normal', enhancement: 'normal' },
  'stick-2': { id: 'stick-2', number: 2, suit: 'stick', version: 'normal', enhancement: 'normal' },
  'stick-3': { id: 'stick-3', number: 3, suit: 'stick', version: 'normal', enhancement: 'normal' },
  'stick-4': { id: 'stick-4', number: 4, suit: 'stick', version: 'normal', enhancement: 'normal' },
  'stick-5': { id: 'stick-5', number: 5, suit: 'stick', version: 'normal', enhancement: 'normal' },
  'stick-6': { id: 'stick-6', number: 6, suit: 'stick', version: 'normal', enhancement: 'normal' },
  'stick-7': { id: 'stick-7', number: 7, suit: 'stick', version: 'normal', enhancement: 'normal' },
  'stick-10': { id: 'stick-10', number: 10, suit: 'stick', version: 'normal', enhancement: 'normal' },
  'stick-11': { id: 'stick-11', number: 11, suit: 'stick', version: 'normal', enhancement: 'normal' },
  'stick-12': { id: 'stick-12', number: 12, suit: 'stick', version: 'normal', enhancement: 'normal' },
}
