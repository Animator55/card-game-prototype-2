import type { Card, GameState } from "../types";
import { defaultDeck } from "../default-data/deck";

export function getRandomCards(
  usedCards: Set<string>,
  count: number = 6
): Record<string, Card> {
  const result: Record<string, Card> = {};
  
  // Filtrar cartas disponibles (no usadas)
  const availableCards = Object.values(defaultDeck).filter(
    card => !usedCards.has(card.id)
  );
  
  // Si no hay suficientes cartas disponibles, retornar las que quedan
  const limit = Math.min(count, availableCards.length);
  
  // Barajar las cartas disponibles
  const shuffled = [...availableCards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  // Tomar las primeras 'limit' cartas
  for (let i = 0; i < limit; i++) {
    result[shuffled[i].id] = shuffled[i];
  }

  return result;
}

export function drawCards(game: GameState, count: number): void {
  const newCards = getRandomCards(game.state.usedCards, count);
  
  // Agregar las nuevas cartas a la mano del jugador
  Object.entries(newCards).forEach(([id, card]) => {
    game.state.usedCards.add(id);
    game.state.playerHand[id] = card;
  });
}
export function onlyDiscardCards(
  game: GameState,
  selectedCards: Set<string>
): number {
  const discardCount = selectedCards.size;
  
  // Mover las cartas seleccionadas a usedCards y removerlas de la mano
  selectedCards.forEach(cardId => {
    delete game.state.playerHand[cardId];
  });
  // Limpiar la selección
  selectedCards.clear();
  return discardCount;
}
export function discardCards(
  game: GameState,
  selectedCards: Set<string>
): void {
  const discardCount = selectedCards.size;
  
  // Mover las cartas seleccionadas a usedCards y removerlas de la mano
  selectedCards.forEach(cardId => {
    delete game.state.playerHand[cardId];
  });
  
  // Limpiar la selección
  selectedCards.clear();
  
  // Robar la misma cantidad de cartas que fueron descartadas
  
  setTimeout(()=>{
    drawCards(game, discardCount);
  }, 400)
}

export function createInitialGameState(): GameState {
  const usedCards = new Set<string>();
  
  return {
    keys: {},
    screen: 'menu',
    popup: undefined,
    state: {
      playerHand: {},
      usedCards: usedCards,
      score: 100000,
      debuff: 'normal',
    },
    player: {
      deck: defaultDeck,
      activables: {},
      jokers: {},
      levels: {
        'bluff': 1,
        'envido': 1,
        'trick': 1,
        're-envido': 1,
        're-trick': 1,
        'royal-envido': 1,
        'tetra-trick': 1,
        'flower-trick': 1,
      },
    },
    lastTime: 0,
  };
}