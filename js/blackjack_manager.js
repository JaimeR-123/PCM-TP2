// Blackjack OOP

let game = null; // Stores the current instance of the game

/**
 * Function to debug and display the state of the game object.
 * @param {Object} obj - The object to be debugged.
 */
function debug(obj) {
  document.getElementById("debug").innerHTML = JSON.stringify(obj); // Displays the state of the object as JSON
}

/**
 * Initializes the game buttons.
 */
function buttonsInitialization() {
  document.getElementById("card").disabled = false; // Enables the button to draw a card
  document.getElementById("stand").disabled = false; // Enables the button to stand
  document.getElementById("new_game").disabled = true; // Disables the button for a new game
}

/**
 * Finalizes the buttons after the game ends.
 */
function finalizeButtons() {
  //TODO: Reveal the dealer's hidden card if you hid it like you were supposed to.

  document.getElementById("card").disabled = true; // Disables the button to draw a card
  document.getElementById("stand").disabled = true; // Disables the button to stand
  document.getElementById("new_game").disabled = false; // Enables the button for a new game
}

//TODO: Implement this method.
/**
 * Clears the page to start a new game.
 */
function clearPage() {
  document.getElementById("dealer").innerHTML = "";
  document.getElementById("player").innerHTML = "";
  document.getElementById("game_status").innerHTML = "";
}

//TODO: Complete this method.
/**
 * Starts a new game of Blackjack.
 */
function newGame() {
  game = new Blackjack(); // Creates a new instance of the Blackjack game
  //debug(game); // Displays the current state of the game for debugging

  game.dealerMove();
  game.dealerMove();
  game.playerMove();

  buttonsInitialization();

  updateDealer(game.getGameState());
  updatePlayer(game.getGameState());

  //TODO: Add missing code.
}

//TODO: Implement this method.
/**
 * Calculates and displays the final score of the game.
 * @param {Object} state - The current state of the game.
 */
function finalScore(state) {}

//TODO: Implement this method.
/**
 * Updates the dealer's state in the game.
 * @param {Object} state - The current state of the game.
 */
function updateDealer(state) {
  let dealerCards = game.getDealerCards();
  const dealerElement = document.getElementById("dealer");

  dealerElement.innerHTML = "";

  const cardsContainer = document.createElement("div");
  cardsContainer.className =
    "dealer-cards d-flex flex-wrap gap-2 mb-2 justify-content-center";

  dealerCards.forEach((card, index) => {
    const cardElement = document.createElement("div");
    cardElement.className = "card-slot";

    if (index === 1 && !state.gameEnded) {
      const hiddenCard = document.createElement("img");
      hiddenCard.src = "img/png/card_back.png";
      hiddenCard.alt = "Hidden Card";
      hiddenCard.className = "card-image";
      cardElement.appendChild(hiddenCard);
    } else {
      printCard(cardElement, card);
    }

    cardsContainer.appendChild(cardElement);
  });

  dealerElement.appendChild(cardsContainer);

  const pointsElement = document.createElement("div");
  const dealerPoints = game.getCardsValue(dealerCards);
  pointsElement.textContent = `Points: ${state.gameEnded ? dealerPoints : ""}`;
  pointsElement.className = "text-bg";
  dealerElement.appendChild(pointsElement);

  if (state.gameEnded) {
    finalizeButtons();
  }
}

//TODO: Implement this method.
/**
 * Updates the player's state in the game.
 * @param {Object} state - The current state of the game.
 */
function updatePlayer(state) {
  let playerCards = game.getPlayerCards();
  const playerElement = document.getElementById("player");

  playerElement.innerHTML = "";

  const cardsContainer = document.createElement("div");
  cardsContainer.className =
    "player-cards d-flex flex-wrap gap-2 mb-2 justify-content-center";

  playerCards.forEach((card) => {
    const cardElement = document.createElement("div");
    cardElement.className = "card-slot";
    printCard(cardElement, card);
    cardsContainer.appendChild(cardElement);
  });

  playerElement.appendChild(cardsContainer);

  const playerPoints = game.getCardsValue(playerCards);
  const pointsElement = document.createElement("div");
  pointsElement.textContent = `Points: ${playerPoints}`;
  pointsElement.className = "text-bg";
  playerElement.appendChild(pointsElement);

  if (state.gameEnded) {
    finalizeButtons();
  }
}

//TODO: Implement this method.
/**
 * Causes the dealer to draw a new card.
 * @returns {Object} - The game state after the dealer's move.
 */
function dealerNewCard() {
  const state = game.dealerMove();
  updateDealer(state);

  return state;
}

//TODO: Implement this method.
/**
 * Causes the player to draw a new card.
 * @returns {Object} - The game state after the player's move.
 */
function playerNewCard() {
  const state = game.playerMove();
  updatePlayer(state);

  if (state.gameEnded) {
    showGameResult(state);
  }
  return state;
}

//TODO: Implement this method.
/**
 * Finishes the dealer's turn.
 */
function dealerFinish() {
  let state = game.getGameState();
  game.setDealerTurn(true);
  while (!state.gameEnded && game.getCardsValue(game.getDealerCards()) < 17) {
    state = dealerNewCard();
  }
  state = game.getGameState();
  updateDealer(state);
  updatePlayer(state);
  showGameResult(state);
}

//TODO: Implement this method.
/**
 * Prints the card in the graphical interface.
 * @param {HTMLElement} element - The element where the card will be displayed.
 * @param {Card} card - The card to be displayed.
 * @param {boolean} [replace=false] - Indicates whether to replace the existing image.
 */
function printCard(element, card, replace = false) {
  let cardValue = card.value;
  let cardSuit = card.suit;
  switch (cardValue) {
    case 1:
      cardValue = "ace";
      break;
    case 11:
      cardValue = "jack";
      break;
    case 12:
      cardValue = "queen";
      break;
    case 13:
      cardValue = "king";
      break;
    default:
      cardValue = card.value.toString();
  }

  const imageName = `${cardValue}_of_${cardSuit}.svg`;

  const img = document.createElement("img");
  img.src = `img/svg/${imageName}`;
  img.alt = `${cardValue} of ${cardSuit}`;
  img.className = "card-image";

  element.appendChild(img);
}

function showGameResult(state) {
  const popup = document.createElement("div");
  popup.className = "win-popup";

  const playerPoints = game.getCardsValue(game.getPlayerCards());
  const dealerPoints = game.getCardsValue(game.getDealerCards());

  if (state.playerWon) {
    popup.innerHTML = `PLAYER WINS!<br><small>Player: ${playerPoints} | Dealer: ${dealerPoints}</small>`;
    popup.className += " win";
  } else if (state.dealerWon) {
    popup.innerHTML = `DEALER WINS!<br><small>Player: ${playerPoints} | Dealer: ${dealerPoints}</small>`;
    popup.className += " lose";
  } else if (state.playerBusted) {
    popup.innerHTML = `PLAYER BUSTED!<br><small>Player: ${playerPoints} | Dealer: ${dealerPoints}</small>`;
    popup.className += " bust";
  } else if (state.dealerBusted) {
    popup.innerHTML = `DEALER BUSTED!<br><small>Player: ${playerPoints} | Dealer: ${dealerPoints}</small>`;
    popup.className += " bust";
  } else if (state.gameTie) {
    popup.innerHTML = `IT'S A TIE!<br><small>Player: ${playerPoints} | Dealer: ${dealerPoints}</small>`;
    popup.className += " win";
  }

  document.body.appendChild(popup);
  // Fechar com tempo
  const timeout = setTimeout(() => {
    if (popup.parentNode) {
      popup.parentNode.removeChild(popup);
    }
  }, 3000);

  // Fechar com clique - adiar para evitar clique imediato
  setTimeout(() => {
    const closePopup = (e) => {
      if (popup.parentNode) {
        popup.parentNode.removeChild(popup);
        document.removeEventListener("click", closePopup);
        clearTimeout(timeout);
      }
    };
    document.addEventListener("click", closePopup);
  }, 100);
}
