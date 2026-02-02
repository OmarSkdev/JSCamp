import { createContext, use, useState } from "react";

export const FavoritesContext = createContext()

export function FavoritesProvider ({ children }) {
    const [favorites, setFavorites] = useState([])

    const addFavorite = (job) => {
        setFavorites((prevFavorites) => [...prevFavorites, job])
    }

    const removeFavorite = (jobID) => {
        setFavorites((prevFavorites) => 
            prevFavorites.filter((job) => job.id !== jobID)
        
        )
    }

    const isFavorite = (jobID) => {
        return favorites.some((job) => job.id === jobID)
    }

    const value = {
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite
    }

    return (
        <FavoritesContext value={value}>
            {children}
        </FavoritesContext>
    )
}