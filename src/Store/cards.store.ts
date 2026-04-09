import { create } from "zustand";

type Card = {
  id: number;
  title: string;
};

type Store = {
  cards: Card[];
  addCard: (title: string) => void;
  removeCard: (id: number) => void;
};

export const useStore = create<Store>((set) => ({
  cards: [
    { id: 1, title: "React" },
    { id: 2, title: "TypeScript" },
    { id: 3, title: "Zustand" },
  ],
  

  addCard: (title) =>
    set((state) => ({
      cards: [
        ...state.cards,
        { id: Date.now(), title },
      ],
    })),

  removeCard: (id) =>
    set((state) => ({
      cards: state.cards.filter((card) => card.id !== id),
    })),
}));