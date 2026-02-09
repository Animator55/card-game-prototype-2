export type Rect = { x: number; y: number; w: number; h: number };

export type Card = {
    id: string;
    number: number;
    suit: 'gold' | 'sword' | 'cup' | 'stick';
    version: 'normal' | 'golden' | 'steel' | 'glass' | 'bonus' | 'mult';
    enhancement: 'normal' | 'foil' | 'holographic' | 'polycromatic';
};

export const HAND_ORDER: Handtypes[] = [
    'bluff',
    'envido',
    'trick',
    're-envido',
    're-trick',
    'royal-envido',
    'tetra-trick',
    'flower-envido',
    'flower-trick',
];

export const HAND_DEFINITIONS: Record<Handtypes, { chips: number, mult: number }> = {
    bluff: { chips: 10, mult: 1 },
    envido: { chips: 20, mult: 2 },
    trick: { chips: 35, mult: 3 },
    're-envido': { chips: 40, mult: 3.5 },
    're-trick': { chips: 50, mult: 4 },
    'royal-envido': { chips: 70, mult: 5 },
    'tetra-trick': { chips: 90, mult: 8 },
    'flower-envido': { chips: 100, mult: 10 },
    'flower-trick': { chips: 100, mult: 14 },
};


export const TRICK_THRESHOLDS: Record<Handtypes_TRICK, number> = {
    bluff: 0,
    trick: 35,
    're-trick': 50,
    'tetra-trick': 90,
    'flower-trick': 100,
};
export const ENVIDO_THRESHOLDS: Record<Handtypes_ENVIDO, number> = {
    bluff: 0,
    envido: 20,
    're-envido': 40,
    'royal-envido': 70,
    'flower-envido': 100,
};


export const CardScoreRelation: Record<string, { trick: number, envido: number }> = {
    '1-sword': { trick: 50, envido: 10 },
    '1-stick': { trick: 40, envido: 10 },
    '7-sword': { trick: 35, envido: 40 },
    '7-gold': { trick: 30, envido: 40 },
    ///
    '3-gold': { trick: 23, envido: 20 },
    '3-stick': { trick: 23, envido: 20 },
    '3-sword': { trick: 23, envido: 20 },
    '3-cup': { trick: 23, envido: 20 },
    ///
    '2-gold': { trick: 17, envido: 17 },
    '2-stick': { trick: 17, envido: 17 },
    '2-sword': { trick: 17, envido: 17 },
    '2-cup': { trick: 17, envido: 17 },
    ///
    '1-gold': { trick: 13, envido: 10 },
    '1-cup': { trick: 13, envido: 10 },
    //
    '12-gold': { trick: 10, envido: 5 },
    '12-stick': { trick: 10, envido: 5 },
    '12-cup': { trick: 10, envido: 5 },
    '12-sword': { trick: 10, envido: 5 },
    '11-gold': { trick: 9, envido: 5 },
    '11-stick': { trick: 9, envido: 5 },
    '11-cup': { trick: 9, envido: 5 },
    '11-sword': { trick: 9, envido: 5 },
    '10-gold': { trick: 8, envido: 5 },
    '10-stick': { trick: 8, envido: 5 },
    '10-cup': { trick: 8, envido: 5 },
    '10-sword': { trick: 8, envido: 5 },
    // '9-gold': {trick: 7, envido: 7},
    // '9-stick': {trick: 7, envido: 10},
    // '9-cup': {trick: 7, envido: 1},
    // '9-sword': {trick: 7, envido: 10},
    // '8-gold': {trick: 6, envido: 10},
    // '8-stick': {trick: 6, envido: 10},
    // '8-cup': {trick: 6, envido: 10},
    // '8-sword': {trick: 6, envido: 10},
    '7-stick': { trick: 5, envido: 40 },
    '7-cup': { trick: 5, envido: 40 },
    '6-gold': { trick: 4, envido: 35 },
    '6-stick': { trick: 4, envido: 35 },
    '6-cup': { trick: 4, envido: 35 },
    '6-sword': { trick: 4, envido: 35 },
    '5-gold': { trick: 3, envido: 30 },
    '5-stick': { trick: 3, envido: 30 },
    '5-cup': { trick: 3, envido: 30 },
    '5-sword': { trick: 3, envido: 30 },
    '4-gold': { trick: 2, envido: 25 },
    '4-stick': { trick: 2, envido: 25 },
    '4-cup': { trick: 2, envido: 25 },
    '4-sword': { trick: 2, envido: 25 },
}

export type Handtypes = 'bluff' |
    'envido' |
    'trick' |
    're-envido' |
    're-trick' |
    'royal-envido' |
    'tetra-trick' |
    'flower-envido' |
    'flower-trick'
export type Handtypes_TRICK = 'bluff' |
    'trick' |
    're-trick' |
    'tetra-trick' |
    'flower-trick'

export type Handtypes_ENVIDO = 'bluff' |
    'envido' |
    're-envido' |
    'royal-envido' |
    'flower-envido'

export interface GameState {
    keys: { [key: string]: boolean };
    screen: 'fight' | 'shop' | 'menu';
    popup: undefined | 'deck' | 'run' | 'options';
    state: {
        playerHand: Record<string, Card>;
        usedCards: Set<string>; // Nuevo: cartas que ya fueron jugadas/descartadas
        score: number;
        debuff: string;
    };
    player: {
        deck: Record<string, Card>;
        activables: Record<string, string>;
        jokers: Record<string, string>;
        levels: Record<string, number>;
    };
    lastTime: number;
}