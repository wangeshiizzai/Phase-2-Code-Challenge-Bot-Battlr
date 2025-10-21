import React from "react";
import BotCard from "./BotCard";

function YourBotArmy({ army, onRemove }) {
  return (
    <div>
      <h2>Your Bot Army </h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {army.map((bot) => (
          <BotCard key={bot.id} bot={bot} handleClick={() => onRemove(bot)} />
        ))}
      </div>
    </div>
  );
}

export default YourBotArmy;
