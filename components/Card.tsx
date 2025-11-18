'use client';

import { Card as CardType } from '@/types';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface CardProps {
  card: CardType;
  onEdit: (card: CardType) => void;
  onDelete: (id: string) => void;
}

export default function Card({ card, onEdit, onDelete }: CardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.02 }}
      className={`group relative bg-background-tertiary border border-border rounded-lg p-4 cursor-pointer transition-all hover:border-border-hover ${
        isDragging ? 'shadow-2xl z-50' : 'shadow-sm'
      }`}
      {...attributes}
      {...listeners}
    >
      <div onClick={() => onEdit(card)} className="space-y-2">
        <h3 className="text-sm font-medium text-white">{card.title}</h3>
        {card.description && (
          <p className="text-xs text-gray-400 line-clamp-3">
            {card.description}
          </p>
        )}
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete(card.id);
        }}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-500/20 rounded"
      >
        <Trash2 className="w-3 h-3 text-red-400" />
      </button>
    </motion.div>
  );
}

