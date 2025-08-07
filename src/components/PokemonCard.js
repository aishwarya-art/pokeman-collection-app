import React from 'react';

// Load collection from localStorage
const getCollection = () => {
  const saved = localStorage.getItem('myCollection');
  return saved ? JSON.parse(saved) : [];
};

// Save collection to localStorage
const saveToCollection = (collection) => {
  localStorage.setItem('myCollection', JSON.stringify(collection));
};

function PokemonCard({ pokemon }) {
  const { name, sprites, types, stats, id } = pokemon;

  const addToCollection = () => {
    const current = getCollection();
    // Prevent duplicate entries
    if (!current.find(p => p.id === id)) {
      current.push(pokemon);
      saveToCollection(current);
      alert(`${name.toUpperCase()} added to your collection!`);
    } else {
      alert(`${name.toUpperCase()} is already in your collection.`);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-4 text-black flex flex-col items-center hover:scale-105 transition">
      <img src={sprites.front_default} alt={name} className="w-20 h-20 mb-2" />
      <h2 className="text-lg font-bold capitalize">{name}</h2>

      <div className="mb-2">
        {types.map(t => (
          <span
            key={t.type.name}
            className="inline-block bg-purple-200 text-purple-800 text-xs px-2 py-1 rounded mr-1"
          >
            {t.type.name}
          </span>
        ))}
      </div>

      <div className="text-sm text-gray-700 mb-2">
        <div>❤️ HP: {stats[0].base_stat}</div>
        <div>⚔️ Attack: {stats[1].base_stat}</div>
        <div>🛡️ Defense: {stats[2].base_stat}</div>
      </div>

      <button
        onClick={addToCollection}
        className="bg-green-500 text-white rounded-full px-3 py-1 hover:bg-green-700"
      >
        ➕ Add
      </button>
    </div>
  );
}

export default PokemonCard;
