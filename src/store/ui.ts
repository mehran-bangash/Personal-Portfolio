import { create } from "zustand";
import type { ProjectCategory } from "@/types";

interface UIStore {
  // Nav
  isNavOpen: boolean;
  activeSection: string;
  setNavOpen: (open: boolean) => void;
  setActiveSection: (section: string) => void;

  // Projects filter
  projectFilter: ProjectCategory;
  setProjectFilter: (filter: ProjectCategory) => void;

  // Contact form
  contactLoading: boolean;
  contactSuccess: boolean;
  setContactLoading: (v: boolean) => void;
  setContactSuccess: (v: boolean) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isNavOpen: false,
  activeSection: "home",
  setNavOpen: (open) => set({ isNavOpen: open }),
  setActiveSection: (section) => set({ activeSection: section }),

  projectFilter: "all",
  setProjectFilter: (filter) => set({ projectFilter: filter }),

  contactLoading: false,
  contactSuccess: false,
  setContactLoading: (v) => set({ contactLoading: v }),
  setContactSuccess: (v) => set({ contactSuccess: v }),
}));
