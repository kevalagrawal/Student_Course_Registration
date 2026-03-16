import { create } from 'zustand';

type ViewMode = 'grid' | 'list';

interface UIState {
  isSidebarOpen: boolean;
  courseViewMode: ViewMode;
  enrollmentViewMode: ViewMode;
}

interface UIActions {
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setCourseViewMode: (mode: ViewMode) => void;
  setEnrollmentViewMode: (mode: ViewMode) => void;
}

export const useUIStore = create<UIState & UIActions>((set) => ({
  isSidebarOpen: false,
  courseViewMode: 'grid',
  enrollmentViewMode: 'table' as unknown as ViewMode,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
  setCourseViewMode: (mode) => set({ courseViewMode: mode }),
  setEnrollmentViewMode: (mode) => set({ enrollmentViewMode: mode }),
}));

