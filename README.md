# Birthday Greeting Website 🐸

A small birthday website with 3 pages:

1. **Lock screen** – enter the secret code, a short loading screen plays.
2. **Greeting cards** – a row of envelope cards with frog icons, falling leaves and a birthday title.
3. **Card view** – click a card (or its frog) to open the letter. Click outside the letter to go back, or click another small card to jump to it.

## Folder structure

```
greeting-site/
├── index.html        the page
├── css/
│   └── style.css     all the styling and layouts
├── js/
│   └── script.js     password, cards, leaves, music
├── images/           hero, balloons, frogs, leaf, letter
└── audio/            (add this folder) your song, e.g. song.mp3
```

## How to open it

Open `index.html` in your browser. The default code is **2911**.

## What to change

All the settings are at the top of `js/script.js`.

- **Password:** change `const CODE = "2911";`
- **Cards (names, messages, photos):** edit the `CARDS` list. Each card looks like this:
  ```js
  {name:"Friend 1", photo:"images/friend1.jpg", color:"#8d6e4a", text:"Your message here"}
  ```
  - `photo` is the picture inside the circle. Leave it `""` to show a coloured circle (`color`) instead.
  - Add or remove lines to change the number of cards.
- **Song:** put your file in an `audio/` folder and set `const SONG_URL = "audio/song.mp3";`. It starts when the site is unlocked and loops. A 🔊 button in the top-left corner mutes it.
- **Song volume:** change `SONG_VOLUME` (0 to 1).
- **Number of leaves:** change the numbers in the two `makeLeaf` loops.
- **Colours, sizes and positions:** `css/style.css`. The layouts for phone, iPad mini, iPad and iPad Pro are the `@media (orientation:portrait)` blocks near the bottom.

## Tips for photos

- Use square pictures, about **400 × 400 px**. They are shown in circles.
- Keep file names lowercase with no spaces (for example `friend1.jpg`). On GitHub, `Friend1.jpg` and `friend1.jpg` are different files.

## Put it online with GitHub Pages

1. Create a new repository on GitHub and upload everything in this folder (`index.html` must be at the top level).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute your site appears at `https://YOUR-NAME.github.io/REPOSITORY-NAME/`.

Notes:
- A single file can be at most 25 MB when uploaded in the browser, which is plenty for a song and photos.
- On a free account the repository must be public, so anyone with the link can see (and download) the files, including the song.

## Troubleshooting

- **No music:** check that `SONG_URL` matches the file name exactly, and that the phone isn't on silent mode. Music only starts after the code is entered.
- **A picture doesn't show:** check the path and spelling (lowercase, no spaces).
- **Fonts look plain:** the title and letter fonts load from Google Fonts, so they need an internet connection.
