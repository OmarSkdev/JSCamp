import { create } from "zustand"

export const useFavoritesStore = create((set, get) => ({
    // Estado
    favorites: [],

    // Acciones
    addFavorite: (jobID) => {
        set((state) => ({
            favorites:state.favorites.includes(jobID) 
            ? state.favorites
            : [...state.favorites, jobID]
        }))
    },

    removeFavorite: (jobID) => {
        set((state) => ({
            favorites: state.favorites.filter((id) => id !== jobID)
        }))
    },
    
    isFavorite: (jobID) => {
        return get().favorites.includes(jobID)
    },

    toogleFavorite: (jobID) => {
        const { addFavorite, removeFavorite, isFavorite } = get()
        const isFav = isFavorite(jobID)
        isFav ? removeFavorite(jobID) : addFavorite(jobID)
    },

    countFavorites: () => get().favorites.length
}))