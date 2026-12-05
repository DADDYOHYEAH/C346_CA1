# Game Basket

Game Basket is a PC game wishlist and budget calculator for C346 CA1. Find game deals, save the ones you're considering, and see how much they'd cost in Singapore dollars.

## Features

- **My Basket** shows your saved games, cover images, prices, and priorities in a scrollable list.
- **Manage your list** by adding games, editing their notes and priorities, and removing games you no longer want.
- **Calculate Total** shows the basket total and how much you're under or over your SGD budget.

### Extra features

- **Live CheapShark search** finds PC games by title and shows the lowest prices CheapShark tracks. A saved game is marked **Added** so you can spot it in the results.
- **Local saving with AsyncStorage** keeps your games, notes, priorities, and budget on your device after you close the app. You can calculate from saved prices offline.
- **Must Buy only** lets you see how much your priority games cost while keeping the full basket available.
- **View Deal** opens the saved offer in your browser so you can check the store's current price.

## How to use Game Basket

1. **Find a game.** Tap **Add Game**, enter a title such as *Portal 2*, and tap **Search**. Each result shows the price in US dollars. Tap **Add** to save it to My Basket. A game you've already saved shows **Added**.
2. **Set your priorities.** Tap a saved game to mark it **Must Buy** or **Maybe** and add a note, such as “Wait for a sale.” Tap **Save Changes**. Use **View Deal** to open the offer in your browser, or **Remove from Basket** to delete the game after confirming.
3. **Check your budget.** Enter a **Budget (S$)** on My Basket and tap **Calculate Total**. Summary shows the saved USD total, the estimated SGD total, and how much you're under or over budget. Tap **Show Must Buy Only** to see what your priority games would cost, then **Show All Games** to bring back the full total. You can also calculate a total with the budget field left blank.

Searching and opening deals need internet access.

## Screenshots

| My Basket | Search for a game | Edit a saved game |
| :---: | :---: | :---: |
| <img src="screenshots/my-basket.png" alt="My Basket showing saved games, priorities, and the SGD budget field" width="230"> | <img src="screenshots/search-games.png" alt="Search results for Portal 2 showing its USD price and saved status" width="230"> | <img src="screenshots/edit-game.png" alt="Edit Game showing the priority and note fields plus the View Deal button" width="230"> |

| All games | Must Buy only |
| :---: | :---: |
| <img src="screenshots/budget-summary.png" alt="Summary showing the estimated SGD cost of all saved games and the budget comparison" width="230"> | <img src="screenshots/must-buy-summary.png" alt="Summary showing the lower total after including only Must Buy games" width="230"> |

## Why convert USD to SGD?

CheapShark returns game prices in **US dollars**, while the budget in Game Basket is in **Singapore dollars**. The app converts the saved USD total to SGD so both amounts can be compared in the same currency. [CheapShark API docs](https://apidocs.cheapshark.com/)

Game Basket uses a **fixed estimate of US$1 = S$1.35**. In the screenshots above, **US$28.93** comes to an estimated **S$39.06**, which is **S$9.06 over** the S$30 budget. With **Must Buy only** selected, the estimate drops to **S$20.22**, leaving **S$9.78**.

The app saves the price shown when you add each game. Check the store through **View Deal** for the current price.

## Run the app

From the `CA1` folder, use Node.js 22.13 or newer on an Expo SDK 58 supported release. With dependencies installed, run:

```powershell
npm run android
```

To use a phone, run `npm start` and open the project in Expo Go. [Get Expo Go for SDK 58](https://expo.dev/go?sdkVersion=58)
