import {create} from 'zustand';
import {persist, createJSONStorage} from 'zustand/middleware';
import {mmkvStorage} from '../services/storage/MMKVService';

export interface PDFDocument {
  id: string; name: string; path: string; size: number; pageCount: number;
  createdAt: number; modifiedAt: number; lastOpenedAt: number;
  thumbnail?: string; isFavorite: boolean; isPasswordProtected: boolean; tags?: string[];
}

export interface Bookmark {
  id: string; documentId: string; pageNumber: number; title?: string; createdAt: number;
}

export interface RecentFile {
  id: string; documentId: string; openedAt: number; lastPage: number;
}

interface AppState {
  documents: PDFDocument[]; recentFiles: RecentFile[]; favorites: string[]; bookmarks: Bookmark[];
  currentDocument: PDFDocument | null; currentPage: number; searchQuery: string; isLoading: boolean; error: string | null;
  addDocument: (doc: PDFDocument) => void;
  updateDocument: (id: string, updates: Partial<PDFDocument>) => void;
  removeDocument: (id: string) => void;
  toggleFavorite: (documentId: string) => void;
  isFavorite: (documentId: string) => boolean;
  addToRecent: (documentId: string, lastPage?: number) => void;
  getRecentFiles: () => RecentFile[];
  clearRecentFiles: () => void;
  addBookmark: (documentId: string, pageNumber: number, title?: string) => void;
  removeBookmark: (id: string) => void;
  getBookmarksForDocument: (documentId: string) => Bookmark[];
  setCurrentDocument: (doc: PDFDocument | null) => void;
  setCurrentPage: (page: number) => void;
  setSearchQuery: (query: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      documents: [], recentFiles: [], favorites: [], bookmarks: [],
      currentDocument: null, currentPage: 1, searchQuery: '', isLoading: false, error: null,

      addDocument: (doc) => set((state) => ({
        documents: state.documents.some(d => d.id === doc.id) ? state.documents : [...state.documents, doc],
      })),
      
      updateDocument: (id, updates) => set((state) => ({
        documents: state.documents.map(doc => doc.id === id ? {...doc, ...updates} : doc),
      })),
      
      removeDocument: (id) => set((state) => ({
        documents: state.documents.filter(doc => doc.id !== id),
        favorites: state.favorites.filter(fid => fid !== id),
        bookmarks: state.bookmarks.filter(b => b.documentId !== id),
        recentFiles: state.recentFiles.filter(r => r.documentId !== id),
      })),
      
      toggleFavorite: (documentId) => set((state) => ({
        favorites: state.favorites.includes(documentId)
          ? state.favorites.filter(id => id !== documentId)
          : [...state.favorites, documentId],
      })),
      
      isFavorite: (documentId) => get().favorites.includes(documentId),
      
      addToRecent: (documentId, lastPage = 1) => set((state) => {
        const existing = state.recentFiles.find(r => r.documentId === documentId);
        if (existing) {
          return { recentFiles: state.recentFiles.map(r => 
            r.documentId === documentId ? {...r, openedAt: Date.now(), lastPage} : r
          )};
        }
        return { recentFiles: [...state.recentFiles, {id: `recent-${Date.now()}`, documentId, openedAt: Date.now(), lastPage}] };
      }),
      
      getRecentFiles: () => get().recentFiles.sort((a, b) => b.openedAt - a.openedAt).slice(0, 20),
      clearRecentFiles: () => set({recentFiles: []}),
      
      addBookmark: (documentId, pageNumber, title) => set((state) => ({
        bookmarks: [...state.bookmarks, {id: `bookmark-${Date.now()}`, documentId, pageNumber, title: title || `Page ${pageNumber}`, createdAt: Date.now()}],
      })),
      
      removeBookmark: (id) => set((state) => ({bookmarks: state.bookmarks.filter(b => b.id !== id)})),
      getBookmarksForDocument: (documentId) => get().bookmarks.filter(b => b.documentId === documentId),
      setCurrentDocument: (doc) => set({currentDocument: doc}),
      setCurrentPage: (page) => set({currentPage: page}),
      setSearchQuery: (query) => set({searchQuery: query}),
      setLoading: (loading) => set({isLoading: loading}),
      setError: (error) => set({error}),
    }),
    { name: 'smart-pdf-storage', storage: createJSONStorage(() => mmkvStorage), partialize: (state) => ({documents: state.documents, recentFiles: state.recentFiles, favorites: state.favorites, bookmarks: state.bookmarks}) }
  )
);