import React, { useEffect, useState } from "react";
import BotCollection from "./components/BotCollection";
// import YourBotArmy from "./components/YourBotArmy";
import YourBotArmy from "./components/BotArmy";
function App() {
  const [bots, setBots] = useState([]);
  const [army, setArmy] = useState([]);

  // Fetch data when app loads
  useEffect(() => {
    fetch("http://localhost:8001/bots")
      .then((res) => res.json())
      .then((data) => setBots(data));
  }, []);

  // Add bot to army
  function addToArmy(bot) {
    if (!army.find((b) => b.id === bot.id)) {
      setArmy([...army, bot]);
    }
  }

  // Remove bot from army
  function removeFromArmy(bot) {
    setArmy(army.filter((b) => b.id !== bot.id));
  }

  return (
    <div>
      <h1>Bot Battlr</h1>
      <YourBotArmy army={army} onRemove={removeFromArmy} />
      <BotCollection bots={bots} onAdd={addToArmy} />
    </div>
  );
}

export default App;
