import React from "react";

function BotCard({ bot, handleClick }) {
  return (
    <div
      onClick={handleClick}
      style={{
        border: "1px solid gray",
        borderRadius: "10px",
        padding: "10px",
        margin: "10px",
        textAlign: "center",
        width: "200px",
        cursor: "pointer",
      }}
    >
      <img
        src={bot.avatar_url}
        alt={bot.name}
        style={{ width: "100%", borderRadius: "10px" }}
      />
      <h3>{bot.name}</h3>
      <p>Class: {bot.bot_class}</p>
      <p>Health: {bot.health}</p>
      <p>Damage: {bot.damage}</p>
    </div>
  );
}

export default BotCard;
