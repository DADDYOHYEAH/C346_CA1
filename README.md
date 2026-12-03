# Game Basket

Game Basket is a React Native app for C346 CA1. Search for PC games, save the prices you find, and check whether your basket fits a Singapore-dollar budget.

## Run on the Android emulator

From `CA1`, use Node.js 22.13 or newer on an Expo SDK 58 supported release. Open an emulator in Android Studio or let Expo start one.

```powershell
npm ci
npm run android
```

For a phone with Expo Go, run `npm start`. Game search calls CheapShark directly. [Get Expo Go for SDK 58](https://expo.dev/go?sdkVersion=58)

## Demo walkthrough

1. Open **Add Game**, search for *Stardew Valley*, and tap **Add** beside the title. Show that the button changes to **Added**, then return to My Basket and add another game.
2. Enter a **Budget (S$)** and tap **Calculate Total**. Show the estimated SGD total, the budget result, and the saved USD total.
3. Edit a game, enter a note, and change its priority to **Maybe**. Save, then open Summary and tap **Show Must Buy Only**. Tap **Show All Games** to bring back the full total.
4. Reopen the app to show that the basket, budget, note, and priority were saved. Open a game and use **Remove from Basket** to show deletion. You can show **View Deal** opening the browser.

For the narrated recording, show the relevant code and keep the recording within 10 minutes. For the SA3.0 ZIP, include the source and assets and leave out `node_modules` and `.expo`.

| Code | What to explain |
| --- | --- |
| `src/app/index.js` | The `FlatList`, budget input, and **Calculate Total** button |
| `src/app/search.js` and `src/app/edit/[id].js` | How users add, edit, and remove games |
| `src/lib/basket.js` | Add the saved prices, multiply by 1.35, and compare with the budget |
| `src/lib/BasketProvider.js` | AsyncStorage keeps the basket and budget on the device |
| `src/lib/gameApi.js` | CheapShark supplies game search results and prices |

## Data sources

Games use the lowest price CheapShark tracks at the time you add them. **View Deal** opens the CheapShark link. The store shows the final price. [CheapShark API docs](https://apidocs.cheapshark.com/)

Summary uses a fixed example rate of US$1 = S$1.35. That makes US$30 an estimated S$40.50, which is S$0.50 over a S$40 budget.
