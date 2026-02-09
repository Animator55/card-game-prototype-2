import { CardScoreRelation, ENVIDO_THRESHOLDS, HAND_DEFINITIONS, HAND_ORDER, TRICK_THRESHOLDS, type Card, type GameState, type Handtypes } from "../types";
import { drawCards, onlyDiscardCards } from "./gameLogic";

export const MAX_CARDS_TO_PLAY = 3;

interface HandResult {
    type: Handtypes;
    baseScore: number;
    multiplier: number;
    finalScore: number;
    cards: Card[];
}

function getCardScore(card: Card, type: 'envido' | 'trick'): number {
    const key = `${card.number}-${card.suit}`;
    return CardScoreRelation[key][type] ?? card.number;
}
function checkEnvido(cards: Card[]): { isEnvido: boolean, suit: string } {
    const suitCount: Record<Card['suit'], number> = {
        gold: 0,
        sword: 0,
        cup: 0,
        stick: 0,
    };

    for (const card of cards) {
        suitCount[card.suit]++;
        if (suitCount[card.suit] >= 2) {
            return { isEnvido: true, suit: card.suit};
        }
    }

    return { isEnvido: false, suit: '' };
}

function calculateEnvidoScore(cards: Card[], suit: Card['suit']): number {
  const suitedCards = cards
    .filter(card => card.suit === suit)
    .map(card => getCardScore(card, 'envido'))
    .sort((a, b) => b - a);

  // Envido solo usa las 2 mejores
  return suitedCards.slice(0, 2).reduce((a, b) => a + b, 0);
}

function detectHandType(cards: Card[]): { type: Handtypes } {
  const { isEnvido, suit } = checkEnvido(cards);

  const baseScoreTrick = cards.reduce(
    (sum, card) => sum + getCardScore(card, 'trick'),
    0
  );

  const baseScoreEnvido = isEnvido
    ? calculateEnvidoScore(cards, suit as Card['suit'])
    : 0;

  const baseScore = baseScoreEnvido > baseScoreTrick
    ? baseScoreEnvido
    : baseScoreTrick;

  let detected: Handtypes = 'bluff';

  const THRESHOLD: any = baseScore === baseScoreEnvido
    ? ENVIDO_THRESHOLDS
    : TRICK_THRESHOLDS;

  for (const hand of HAND_ORDER) {
    if (baseScore >= THRESHOLD[hand]) {
      detected = hand;
    }
  }

  return { type: detected };
}


// Calcula el score base de las cartas
function calculateBaseScore(handType: Handtypes, cards: Card[]): number {
    let baseChips = 0;

    // Añadir nivel de la mano
    baseChips += (HAND_DEFINITIONS[handType].chips);

    const cardsSum = cards.reduce((sum, card) => {
        let value = CardScoreRelation[card.number+'-'+card.suit].trick;

        // Bonuses por versión de carta
        switch (card.version) {
            case 'bonus': value += 40; break;
        }

        return sum + value;
    }, 0);

    return baseChips + cardsSum;
}

// Calcula el multiplicador basado en el tipo de mano y nivel
function calculateMultiplier(
    handType: Handtypes,
    level: number,
    cards: Card[]
): number {
    let baseMult = 0;

    // Añadir nivel de la mano
    baseMult += (HAND_DEFINITIONS[handType].mult);

    // Bonuses por enhancement de cartas
    cards.forEach(card => {
        switch (card.enhancement) {
            case 'holographic': baseMult += 10; break;
            case 'polycromatic': baseMult *= 2; break;
        }
    });

    return baseMult;
}

// Función principal para evaluar una mano
export function evaluateHand(
    cards: Card[],
    playerLevels: Record<string, number>
): HandResult {
    const { type } = detectHandType(cards);
    const level = playerLevels[type] || 1;
    const baseScore = calculateBaseScore(type, cards);
    const multiplier = calculateMultiplier(type, level, cards);
    const finalScore = Math.floor(baseScore * multiplier);

    return {
        type,
        baseScore,
        multiplier,
        finalScore,
        cards,
    };
}

// Función para jugar la mano seleccionada
export function playHand(
    game: GameState,
    selectedCardIds: Set<string>
): HandResult | null {
    // Validar que no se seleccionen más de MAX_CARDS_TO_PLAY cartas
    if (selectedCardIds.size < MAX_CARDS_TO_PLAY) {
        console.error(`No puedes jugar menos de ${MAX_CARDS_TO_PLAY} cartas`);
        return null;
    }

    // Obtener las cartas seleccionadas
    const selectedCards: Card[] = [];
    selectedCardIds.forEach(id => {
        const card = game.state.playerHand[id];
        if (card) {
            selectedCards.push(card);
        }
    });

    // Evaluar la mano
    const result = evaluateHand(selectedCards, game.player.levels);

    onlyDiscardCards(game, selectedCardIds)

    console.log('Hand played:', {
        type: result.type,
        baseScore: result.baseScore,
        multiplier: result.multiplier,
        finalScore: result.finalScore,
    });

    return result;
}

// Función helper para validar selección de cartas
export function canSelectCard(
    currentSelection: Set<string>,
    cardId: string
): boolean {
    // Si la carta ya está seleccionada, siempre se puede deseleccionar
    if (currentSelection.has(cardId)) {
        return true;
    }

    // Si no está seleccionada, verificar que no se exceda el límite
    return currentSelection.size < MAX_CARDS_TO_PLAY;
}