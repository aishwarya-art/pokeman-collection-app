import React, { useEffect, useState } from 'react';
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Load/save from localStorage
const getCollection = () => {
  const saved = localStorage.getItem('myCollection');
  return saved ? JSON.parse(saved) : [];
};

const saveCollection = (collection) => {
  localStorage.setItem('myCollection', JSON.stringify(collection));
};

// Sortable Pokémon Card Component
function SortablePokemon({ pokemon, id }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white text-black rounded-xl shadow-md p-4 flex items-center gap-4 mb-4"
    >
      <img src={pokemon.sprites.front_default} alt={pokemon.name} className="w-16 h-16" />
      <div className="flex-1">
        <h2 className="capitalize text-lg font-bold">{pokemon.name}</h2>
        <div className="text-xs text-gray-700">
          {pokemon.types.map(t => t.type.name).join(', ')}
        </div>
      </div>
    </div>
  );
}

function Collection() {
  const [collection, setCollection] = useState([]);

  useEffect(() => {
    const stored = getCollection();
    setCollection(stored);
  }, []);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = collection.findIndex(p => p.id === active.id);
      const newIndex = collection.findIndex(p => p.id === over.id);

      const newOrder = arrayMove(collection, oldIndex, newIndex);
      setCollection(newOrder);
      saveCollection(newOrder);
    }
  };

  if (!collection.length) {
    return <div className="text-white text-lg">No Pokémon in your collection yet!</div>;
  }

  return (
    <div className="max-w-xl mx-auto px-4">
      <h2 className="text-white text-2xl font-bold mb-6">📦 My Collection</h2>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={collection.map(p => p.id)}
          strategy={verticalListSortingStrategy}
        >
          {collection.map(pokemon => (
            <SortablePokemon key={pokemon.id} id={pokemon.id} pokemon={pokemon} />
          ))}
        </SortableContext>
      </DndContext>
    </div>
  );
}

export default Collection;
