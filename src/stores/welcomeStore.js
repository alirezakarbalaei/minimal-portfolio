import { create } from "zustand";
import { persist } from "zustand/middleware";

/**
 * Welcome Modal Store
 * 
 * Manages welcome modal state using Zustand with persist middleware.
 * - showModal: Shows on first visit only (persisted to localStorage)
 */
export const useWelcomeStore = create(
  persist(
    (set) => ({
      showModal: true, // Show modal on first visit

      /**
       * Handle modal close action
       */
      handleCloseModal: () => {
        set({ showModal: false });
      },
    }),
    {
      name: "portfolio-welcome-modal", // localStorage key
    }
  )
);

