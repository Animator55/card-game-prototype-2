import { HAND_DEFINITIONS, type Card, type GameState, type Handtypes } from "./types";
import { drawCards, onlyDiscardCards, createInitialGameState } from "./logic/gameLogic";
import { evaluateHand, playHand, canSelectCard, MAX_CARDS_TO_PLAY } from "./logic/fightSystem";

// Game state
const game = createInitialGameState();
const selectedCards = new Set<string>();

// Animation state
interface AnimationState {
  state: 'idle' | 'playing' | 'complete';
  accumulatedChips: number;
  accumulatedMult: number;
  handType?: Handtypes;
  animationTime: number;
}

const animationState: AnimationState = {
  state: 'idle',
  accumulatedChips: 0,
  accumulatedMult: 0,
  animationTime: 0
};

// Get the app container
const appContainer = document.getElementById('app')!;

// Render functions
function renderMenu(): string {
  return `
    <div class="game-container">
      <div class="menu-screen">
        <div class="menu-title">TRUCO BALATRO</div>
        <button class="menu-button" data-action="start-game">Start Game</button>
        <button class="menu-button" data-action="view-deck">View Deck</button>
        <button class="menu-button" data-action="options">Options</button>
      </div>
    </div>
  `;
}

function renderCard(card: Card, isSelected: boolean): string {
  const suitColors: Record<Card['suit'], string> = {
    gold: 'gold',
    sword: 'cyan',
    cup: 'darkblue',
    stick: 'green'
  };

  return `
    <div class="card ${card.suit} ${isSelected ? 'selected' : ''}" 
         data-card-id="${card.id}"
         style="color: ${suitColors[card.suit]}">
      ${card.version !== 'normal' ? `<div class="card-version">${card.version}</div>` : ''}
      ${card.enhancement !== 'normal' ? `<div class="card-enhancement">${card.enhancement}</div>` : ''}
      <div class="card-number">${card.number}</div>
      <div class="card-suit">${card.suit}</div>
    </div>
  `;
}

function renderFight(): string {
  const handCards = Object.values(game.state.playerHand);
  const canPlay = selectedCards.size === MAX_CARDS_TO_PLAY;
  const canDiscard = selectedCards.size > 0;

  let animationHTML = '';
  if (animationState.state === 'playing' && animationState.handType) {
    animationHTML = `
      <div class="animation-container">
        <div class="animation-result">
          <div class="hand-type">${animationState.handType}</div>
          <div class="score-breakdown">
            Chips: ${animationState.accumulatedChips} × ${animationState.accumulatedMult}
            = ${Math.floor(animationState.accumulatedChips * animationState.accumulatedMult)}
          </div>
        </div>
      </div>
    `;
  }

  
    const cards: Card[] = [];
    selectedCards.forEach(id => {
      const card = game.state.playerHand[id];
      if (card) cards.push(card);
    });
    const { type } = evaluateHand(cards, game.player.levels);
    const baseScore = HAND_DEFINITIONS[type].chips * game.player.levels[type]
    const multiplier = HAND_DEFINITIONS[type].mult * game.player.levels[type]
    const prediction = type === 'bluff' ? '' : `${type}: ${baseScore + 'x' + multiplier}`

  return `
    <div class="game-container">
      <div class="fight-screen">
        <div class="fight-header">
          <div class="score-display">Score: ${game.state.score}</div>
          <div class="score-display">${prediction}</div>
          <div class="action-buttons">
            <button class="action-button" data-action="play-hand" ${!canPlay ? 'disabled' : ''}>
              Play Hand (${selectedCards.size}/${MAX_CARDS_TO_PLAY})
            </button>
            <button class="action-button" data-action="discard" ${!canDiscard ? 'disabled' : ''}>
              Discard (${selectedCards.size})
            </button>
            <button class="action-button" data-action="view-deck">View Deck</button>
            <button class="action-button" data-action="menu">Menu</button>
          </div>
        </div>
        <div class="card-area">
          <div class="hand-container">
            ${handCards.map(card => renderCard(card, selectedCards.has(card.id))).join('')}
          </div>
          ${animationHTML}
        </div>
      </div>
    </div>
  `;
}

function renderDeckPopup(): string {
  const deckCards = Object.values(game.player.deck);
  
  return `
    <div class="popup-overlay" data-popup="deck">
      <div class="popup-content">
        <div class="popup-title">Your Deck</div>
        <div class="deck-grid">
          ${deckCards.map(card => renderCard(card, false)).join('')}
        </div>
        <button class="close-button" data-action="close-popup">Close</button>
      </div>
    </div>
  `;
}

function renderOptionsPopup(): string {
  return `
    <div class="popup-overlay" data-popup="options">
      <div class="popup-content">
        <div class="popup-title">Options</div>
        <p>Game options will be added here.</p>
        <button class="close-button" data-action="close-popup">Close</button>
      </div>
    </div>
  `;
}

function render(): void {
  let html = '';

  // Render main screen
  if (game.screen === 'menu') {
    html = renderMenu();
  } else if (game.screen === 'fight') {
    html = renderFight();
  }

  // Add popups
  if (game.popup === 'deck') {
    html += renderDeckPopup();
  } else if (game.popup === 'options') {
    html += renderOptionsPopup();
  }

  appContainer.innerHTML = html;
  attachEventListeners();
}

// Event handling
function attachEventListeners(): void {
  // Card selection
  document.querySelectorAll('[data-card-id]').forEach(element => {
    element.addEventListener('click', (e) => {
      const cardId = (e.currentTarget as HTMLElement).dataset.cardId!;
      handleCardClick(cardId);
    });
  });

  // Action buttons
  document.querySelectorAll('[data-action]').forEach(element => {
    element.addEventListener('click', (e) => {
      const action = (e.currentTarget as HTMLElement).dataset.action!;
      handleAction(action);
    });
  });

  // Close popup on overlay click
  document.querySelectorAll('.popup-overlay').forEach(element => {
    element.addEventListener('click', (e) => {
      if (e.target === element) {
        game.popup = undefined;
        render();
      }
    });
  });
}

function handleCardClick(cardId: string): void {
  if (animationState.state !== 'idle') return;

  if (canSelectCard(selectedCards, cardId)) {
    if (selectedCards.has(cardId)) {
      selectedCards.delete(cardId);
    } else {
      selectedCards.add(cardId);
    }
    render();
  }
}

function handleAction(action: string): void {
  switch (action) {
    case 'start-game':
      game.screen = 'fight';
      drawCards(game, 6);
      render();
      break;

    case 'play-hand':
      if (selectedCards.size === MAX_CARDS_TO_PLAY && animationState.state === 'idle') {
        playHandAction();
      }
      break;

    case 'discard':
      if (selectedCards.size > 0 && animationState.state === 'idle') {
        discardAction();
      }
      break;

    case 'view-deck':
      game.popup = 'deck';
      render();
      break;

    case 'options':
      game.popup = 'options';
      render();
      break;

    case 'menu':
      game.screen = 'menu';
      game.popup = undefined;
      render();
      break;

    case 'close-popup':
      game.popup = undefined;
      render();
      break;
  }
}

function playHandAction(): void {
  const result = playHand(game, selectedCards);
  
  if (result) {
    // Start animation
    animationState.state = 'playing';
    animationState.accumulatedChips = result.baseScore;
    animationState.accumulatedMult = result.multiplier;
    animationState.handType = result.type;
    animationState.animationTime = 0;

    // Clear selection
    selectedCards.clear();
    render();

    // Complete animation after delay
    setTimeout(() => {
      animationState.state = 'complete';
      game.state.score -= Math.floor(
        animationState.accumulatedChips * animationState.accumulatedMult
      );
      
      setTimeout(() => {
        animationState.state = 'idle';
        drawCards(game, 3);
        render();
      }, 500);
      
      render();
    }, 2000);
  }
}

function discardAction(): void {
  const discardCount = selectedCards.size;
  onlyDiscardCards(game, selectedCards);
  
  setTimeout(() => {
    drawCards(game, discardCount);
    render();
  }, 400);
  
  render();
}

// Game loop for animations (if needed)
let lastTime = performance.now();

function gameLoop(currentTime: number): void {
  const deltaTime = currentTime - lastTime;
  lastTime = currentTime;

  // Update animation state if needed
  if (animationState.state === 'playing') {
    animationState.animationTime += deltaTime;
  }

  requestAnimationFrame(gameLoop);
}

// Initialize
render();
gameLoop(performance.now());