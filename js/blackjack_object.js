// Blackjack object

/**
 * Class that represents the Blackjack game.
 */
class Blackjack {
  // Constant that defines the maximum points to avoid busting in Blackjack
  static MAX_POINTS = 21;
  // Constant that defines the point threshold at which the dealer must stand
  static DEALER_MAX_TURN_POINTS = 21;

  /**
   * Creates an instance of Blackjack and initializes the deck.
   */
  constructor() {
    this.dealerCards = []; // Array to hold the dealer's cards
    this.playerCards = []; // Array to hold the player's cards
    this.dealerTurn = false; // Flag to indicate if it's the dealer's turn to play
    this.deckIndex = 0;

    // State of the game with information about the outcome
    this.state = {
      gameEnded: false, // Indicates whether the game has ended
      gameTie: false,
      playerWon: false, // Indicates if the player has won
      dealerWon: false, // Indicates if the dealer has won
      playerBusted: false, // Indicates if the player has exceeded MAX_POINTS
      dealerBusted: false, // Indicates if the dealer has exceeded MAX_POINTS
    };

    // Initialize the deck of cards
    this.deck = this.shuffle(this.newDeck()); // Create and shuffle a new deck
  }

  //TODO: Implement this method
  /**
   * Creates a new deck of cards.
   * @returns {Card[]} - An array of cards.
   */
  newDeck() {
    const suits = ["hearts", "diamonds", "clubs", "spades"];
    const deck = [];
    for (const suit of suits) {
      for (let i = 1; i <= 13; i++) {
        deck.push({ suit, value: i });
      }
    }
    return deck;
  }

  //TODO: Implement this method
  /**
   * Shuffles the deck of cards.
   * @param {Card[]} deck - The deck of cards to be shuffled.
   * @returns {Card[]} - The shuffled deck.
   */
  shuffle(deck) {
    const indexA = [];
    const shuffledDeck = [];
    for (let i = 1; i <= 52; i++) {
      indexA.push(i);
    }
    for (let i = 0; i <= 51; i++) {
      const x = getRandomInt(52);
      if (indexA[x] != null) {
        shuffledDeck.push(deck[x]);
        indexA[x] = null;
      } else {
        i--;
      }
    }
    console.log(shuffledDeck);
    return shuffledDeck;
  }

  /**
   * Returns the dealer's cards.
   * @returns {Card[]} - An array containing the dealer's cards.
   */
  getDealerCards() {
    return this.dealerCards.slice(); // Return a copy of the dealer's cards
  }

  /**
   * Returns the player's cards.
   * @returns {Card[]} - An array containing the player's cards.
   */
  getPlayerCards() {
    return this.playerCards.slice(); // Return a copy of the player's cards
  }

  /**
   * Sets whether it is the dealer's turn to play.
   * @param {boolean} val - Value indicating if it's the dealer's turn.
   */
  setDealerTurn(val) {
    this.dealerTurn = val; // Update the dealer's turn status
  }

  //TODO: Implement this method
  /**
   * Calculates the total value of the provided cards.
   * @param {Card[]} cards - Array of cards to be evaluated.
   * @returns {number} - The total value of the cards.
   */
  getCardsValue(cards) {
    let x = 0;
    let aces = 0;

    for (const card of cards) {
      if (card.value >= 11 && card.value <= 13) {
        x += 10;
      } else if (card.value == 1) {
        aces++;
      } else {
        x += card.value;
      }
    }

    if (aces >= 1) {
      if (x + 11 + (aces - 1) <= 21) {
        x += 11 + (aces - 1);
      } else {
        x += aces;
      }
    }

    return x;
  }

  //TODO: Implement this method
  /**
   * Executes the dealer's move by adding a card to the dealer's array.
   * @returns {Object} - The game state after the dealer's move.
   */
  dealerMove() {
    this.dealerCards.push(this.deck[this.deckIndex]);
    this.deckIndex++;
    this.getGameState();
    return this.state;
  }

  //TODO: Implement this method
  /**
   * Executes the player's move by adding a card to the player's array.
   * @returns {Object} - The game state after the player's move.
   */
  playerMove() {
    this.playerCards.push(this.deck[this.deckIndex]);
    this.deckIndex++;
    this.getGameState();
    return this.state;
  }

  //TODO: Implement this method
  /**
   * Checks the game state based on the dealer's and player's cards.
   * @returns {Object} - The updated game state.
   */
  getGameState() {
    const playerValue = this.getCardsValue(this.playerCards);
    const dealerValue = this.getCardsValue(this.dealerCards);

    this.state = {
      gameEnded: false,
      gameTie: false,
      playerWon: false,
      dealerWon: false,
      playerBusted: false,
      dealerBusted: false,
    };

    if (playerValue > Blackjack.MAX_POINTS) {
      this.state.playerBusted = true;
      this.state.dealerWon = true;
      this.state.gameEnded = true;
      return this.state;
    }
    if (this.dealerTurn && dealerValue > Blackjack.MAX_POINTS) {
      this.state.dealerBusted = true;
      this.state.playerWon = true;
      this.state.gameEnded = true;
      return this.state;
    }
    if (this.dealerTurn && dealerValue >= 17) {
      this.state.gameEnded = true;
      if (playerValue > dealerValue) {
        this.state.playerWon = true;
      } else if (dealerValue > playerValue) {
        this.state.dealerWon = true;
      } else {
        this.state.gameTie = true;
      }
      return this.state;
    }

    this.state.gameEnded = false;
    return this.state;
  }
}

function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}
