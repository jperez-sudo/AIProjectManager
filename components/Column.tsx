'use client';

import { Column as ColumnType, Card as CardType } from '@/types';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Card from './Card';
import { Plus, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface ColumnProps {
  column: ColumnType;
  cards: CardType[];
  onAddCard: (columnId: string) => void;
  onEditCard: (card: CardType) => void;
  onDeleteCard: (id: string) => void;
  onDeleteColumn: (id: string) => void;
}

export default function Column({
  column,
  cards,
  onAddCard,
  onEditCard,
  onDeleteCard,
  onDeleteColumn,
}: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col bg-background-secondary border border-border rounded-xl p-4 h-fit min-h-[200px] w-80 flex-shrink-0"
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-white uppercase tracking-wider">
            {column.title}
          </h2>
          <span className="text-xs text-gray-500 bg-background-tertiary px-2 py-0.5 rounded-full">
            {cards.length}
          </span>
        </div>
        <button
          onClick={() => onDeleteColumn(column.id)}
          className="opacity-0 hover:opacity-100 transition-opacity p-1 hover:bg-red-500/20 rounded"
        >
          <Trash2 className="w-4 h-4 text-red-400" />
        </button>
      </div>

      {/* Cards Container */}
      <div
        ref={setNodeRef}
        className={`flex-1 space-y-3 transition-colors rounded-lg p-2 -mx-2 ${
          isOver ? 'bg-accent-primary/10' : ''
        }`}
      >
        <SortableContext items={cards.map((c) => c.id)} strategy={verticalListSortingStrategy}>
          {cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onEdit={onEditCard}
              onDelete={onDeleteCard}
            />
          ))}
        </SortableContext>
      </div>

      {/* Add Card Button */}
      <button
        onClick={() => onAddCard(column.id)}
        className="mt-3 flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors py-2 px-3 hover:bg-background-tertiary rounded-lg group"
      >
        <Plus className="w-4 h-4 group-hover:scale-110 transition-transform" />
        <span>Add Card</span>
      </button>
    </motion.div>
  );
}

