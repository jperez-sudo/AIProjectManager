'use client';

import { useState, useMemo } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { BoardData, Card as CardType, Column as ColumnType } from '@/types';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from '@dnd-kit/core';
import { sortableKeyboardCoordinates, arrayMove } from '@dnd-kit/sortable';
import Column from '@/components/Column';
import Card from '@/components/Card';
import CardModal from '@/components/CardModal';
import PromptModal from '@/components/PromptModal';
import ConfirmModal from '@/components/ConfirmModal';
import AlertModal from '@/components/AlertModal';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const initialData: BoardData = {
  columns: [
    { id: 'todo', title: 'To Do', cardIds: [] },
    { id: 'in-progress', title: 'In Progress', cardIds: [] },
    { id: 'completed', title: 'Completed', cardIds: [] },
  ],
  cards: {},
  columnOrder: ['todo', 'in-progress', 'completed'],
};

export default function Home() {
  const [boardData, setBoardData] = useLocalStorage<BoardData>('kanban-board', initialData);
  const [activeCard, setActiveCard] = useState<CardType | null>(null);
  const [editingCard, setEditingCard] = useState<CardType | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Modal states
  const [promptModal, setPromptModal] = useState<{
    isOpen: boolean;
    title: string;
    placeholder: string;
    onConfirm: (value: string) => void;
  }>({
    isOpen: false,
    title: '',
    placeholder: '',
    onConfirm: () => {},
  });
  
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {},
  });
  
  const [alertModal, setAlertModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
  }>({
    isOpen: false,
    title: '',
    message: '',
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Add new column
  const addColumn = () => {
    setPromptModal({
      isOpen: true,
      title: 'Add New Column',
      placeholder: 'Enter column name...',
      onConfirm: (columnName: string) => {
        const newColumnId = `column-${Date.now()}`;
        const newColumn: ColumnType = {
          id: newColumnId,
          title: columnName,
          cardIds: [],
        };

        setBoardData({
          ...boardData,
          columns: [...boardData.columns, newColumn],
          columnOrder: [...boardData.columnOrder, newColumnId],
        });
        
        setPromptModal({ ...promptModal, isOpen: false });
      },
    });
  };

  // Delete column
  const deleteColumn = (columnId: string) => {
    if (boardData.columns.length <= 1) {
      setAlertModal({
        isOpen: true,
        title: 'Cannot Delete Column',
        message: 'You must have at least one column!',
      });
      return;
    }

    const column = boardData.columns.find((c) => c.id === columnId);
    if (!column) return;

    const performDelete = () => {
      // Remove cards in this column
      const newCards = { ...boardData.cards };
      column.cardIds.forEach((cardId) => {
        delete newCards[cardId];
      });

      setBoardData({
        columns: boardData.columns.filter((c) => c.id !== columnId),
        cards: newCards,
        columnOrder: boardData.columnOrder.filter((id) => id !== columnId),
      });
      
      setConfirmModal({ ...confirmModal, isOpen: false });
    };

    if (column.cardIds.length > 0) {
      setConfirmModal({
        isOpen: true,
        title: 'Delete Column',
        message: `Delete "${column.title}" and all its ${column.cardIds.length} card${column.cardIds.length > 1 ? 's' : ''}?`,
        onConfirm: performDelete,
      });
    } else {
      performDelete();
    }
  };

  // Add new card
  const addCard = (columnId: string) => {
    setPromptModal({
      isOpen: true,
      title: 'Add New Card',
      placeholder: 'Enter card title...',
      onConfirm: (cardTitle: string) => {
        const newCardId = `card-${Date.now()}`;
        const newCard: CardType = {
          id: newCardId,
          title: cardTitle,
          description: '',
          columnId,
        };

        const column = boardData.columns.find((c) => c.id === columnId);
        if (!column) return;

        setBoardData({
          ...boardData,
          cards: {
            ...boardData.cards,
            [newCardId]: newCard,
          },
          columns: boardData.columns.map((c) =>
            c.id === columnId ? { ...c, cardIds: [...c.cardIds, newCardId] } : c
          ),
        });
        
        setPromptModal({ ...promptModal, isOpen: false });
      },
    });
  };

  // Edit card
  const editCard = (card: CardType) => {
    setEditingCard(card);
    setIsModalOpen(true);
  };

  // Save card changes
  const saveCard = (updatedCard: CardType) => {
    setBoardData({
      ...boardData,
      cards: {
        ...boardData.cards,
        [updatedCard.id]: updatedCard,
      },
    });
  };

  // Delete card
  const deleteCard = (cardId: string) => {
    const card = boardData.cards[cardId];
    if (!card) return;

    const newCards = { ...boardData.cards };
    delete newCards[cardId];

    setBoardData({
      ...boardData,
      cards: newCards,
      columns: boardData.columns.map((c) =>
        c.id === card.columnId
          ? { ...c, cardIds: c.cardIds.filter((id) => id !== cardId) }
          : c
      ),
    });
  };

  // Drag handlers
  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const card = boardData.cards[active.id as string];
    if (card) {
      setActiveCard(card);
    }
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId === overId) return;

    const activeCard = boardData.cards[activeId];
    if (!activeCard) return;

    // Check if we're dragging over a column
    const overColumn = boardData.columns.find((col) => col.id === overId);
    const activeColumn = boardData.columns.find((col) => col.id === activeCard.columnId);

    if (overColumn && activeColumn && overColumn.id !== activeColumn.id) {
      // Moving to a different column
      setBoardData({
        ...boardData,
        cards: {
          ...boardData.cards,
          [activeId]: { ...activeCard, columnId: overColumn.id },
        },
        columns: boardData.columns.map((col) => {
          if (col.id === activeColumn.id) {
            return { ...col, cardIds: col.cardIds.filter((id) => id !== activeId) };
          }
          if (col.id === overColumn.id) {
            return { ...col, cardIds: [...col.cardIds, activeId] };
          }
          return col;
        }),
      });
    } else {
      // Reordering within the same column
      const overCard = boardData.cards[overId];
      if (overCard && activeCard.columnId === overCard.columnId) {
        const column = boardData.columns.find((col) => col.id === activeCard.columnId);
        if (!column) return;

        const oldIndex = column.cardIds.indexOf(activeId);
        const newIndex = column.cardIds.indexOf(overId);

        if (oldIndex !== -1 && newIndex !== -1) {
          const newCardIds = arrayMove(column.cardIds, oldIndex, newIndex);
          setBoardData({
            ...boardData,
            columns: boardData.columns.map((col) =>
              col.id === column.id ? { ...col, cardIds: newCardIds } : col
            ),
          });
        }
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveCard(null);
  };

  const columnsWithCards = useMemo(() => {
    return boardData.columnOrder.map((columnId) => {
      const column = boardData.columns.find((c) => c.id === columnId);
      if (!column) return null;

      const cards = column.cardIds
        .map((cardId) => boardData.cards[cardId])
        .filter(Boolean);

      return { column, cards };
    }).filter(Boolean) as { column: ColumnType; cards: CardType[] }[];
  }, [boardData]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <main className="min-h-screen p-8">
        <div className="max-w-[1600px] mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white mb-2">Project Manager</h1>
            <p className="text-gray-400">Organize your tasks with a beautiful kanban board</p>
          </motion.div>

          {/* Board */}
          <div className="flex gap-6 overflow-x-auto pb-4">
            {columnsWithCards.map(({ column, cards }) => (
              <Column
                key={column.id}
                column={column}
                cards={cards}
                onAddCard={addCard}
                onEditCard={editCard}
                onDeleteCard={deleteCard}
                onDeleteColumn={deleteColumn}
              />
            ))}

            {/* Add Column Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              onClick={addColumn}
              className="flex-shrink-0 w-80 h-fit bg-background-secondary/50 border-2 border-dashed border-border hover:border-accent-primary rounded-xl p-8 flex flex-col items-center justify-center gap-3 transition-all group"
            >
              <Plus className="w-8 h-8 text-gray-500 group-hover:text-accent-primary transition-colors" />
              <span className="text-sm font-medium text-gray-500 group-hover:text-accent-primary transition-colors">
                Add Column
              </span>
            </motion.button>
          </div>
        </div>
      </main>

      {/* Drag Overlay */}
      <DragOverlay>
        {activeCard ? (
          <div className="rotate-3 opacity-80">
            <Card
              card={activeCard}
              onEdit={() => {}}
              onDelete={() => {}}
            />
          </div>
        ) : null}
      </DragOverlay>

      {/* Edit Modal */}
      <CardModal
        card={editingCard}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCard(null);
        }}
        onSave={saveCard}
        onDelete={deleteCard}
      />
      
      {/* Prompt Modal */}
      <PromptModal
        isOpen={promptModal.isOpen}
        title={promptModal.title}
        placeholder={promptModal.placeholder}
        onConfirm={promptModal.onConfirm}
        onCancel={() => setPromptModal({ ...promptModal, isOpen: false })}
      />
      
      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        title={confirmModal.title}
        message={confirmModal.message}
        confirmText="Delete"
        variant="danger"
        onConfirm={confirmModal.onConfirm}
        onCancel={() => setConfirmModal({ ...confirmModal, isOpen: false })}
      />
      
      {/* Alert Modal */}
      <AlertModal
        isOpen={alertModal.isOpen}
        title={alertModal.title}
        message={alertModal.message}
        variant="warning"
        onClose={() => setAlertModal({ ...alertModal, isOpen: false })}
      />
    </DndContext>
  );
}

