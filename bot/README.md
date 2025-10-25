# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

Bot Battlr

Author: Yvonne Wangeshi
License: MIT

What is Bot Battlr?

Bot Battlr is a fun web app where you can see robots, add them to your army, and manage your bot army. You can also remove bots forever if you want.

Features

See all bots in the bot collection.

Click a bot to add it to your army (only once).

Click a bot in your army to release it.

Click the red "x" to delete a bot permanently.

Advanced: view bot details, sort by health/damage/armor, filter by bot class.

How to Run

Clone the project:

git clone <your-repo-url>
cd bot-battlr


Install React dependencies:

npm install


Start JSON server:

json-server --watch db.json --port 8001


Start the app:

npm start


Open your browser at http://localhost:3000

Bot Data Example
{
  "bots": [
    {
      "id": 101,
      "name": "wHz-93",
      "health": 94,
      "damage": 20,
      "armor": 63,
      "bot_class": "Support",
      "catchphrase": "1010010101001101100011000111101",
      "avatar_url": "https://robohash.org/nostrumrepellendustenetur.png"
    }
  ]
}

Components

BotCollection – shows all bots.

YourBotArmy – shows bots you added.

BotSpecs – shows bot details.

SortBar – helps sort/filter bots.

License

MIT
