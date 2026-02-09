import { useState } from "react"
import { Link } from "./Link"
import styles from "./JobCard.module.css"
import { useFavoritesStore } from "../src/store/favoriteStore"
import { useAuthStore } from "../src/store/authStore"

function JobCardBotonFavorito ( { jobId} ) {
    const { isLoggedIn } = useAuthStore()

    const { toogleFavorite, isFavorite } = useFavoritesStore()

    return (
        <button
            disabled={!isLoggedIn}
            className={styles.favoriteButton}
            onClick={() => toogleFavorite(jobId)}
            aria-label={ isFavorite(jobId) ? 'Eliminar de Favoritos' : 'Agregar a Favoritos'}
        >
            { isFavorite(jobId) ? '❤️' : '🤍'}
        </button>
    )
}

export function JobCardApplyBoton({ jobId }) {
    const[ isApplied, setIsApplied ] = useState(false)
    const { isLoggedIn } = useAuthStore()
    
    const botonClasses = isApplied ? 'button-apply-job is-applied' : 'button-apply-job'
    const botonTexto = isApplied ? 'Aplicado' : 'Aplicar'
     const manejoApplyClick = () => {
        setIsApplied(true)
    }

    return (
        <button disabled={!isLoggedIn}  onClick={manejoApplyClick}>
            {botonTexto}
        </button>
    )
}


export function JobCard( {job} ) {

    return (
        <article
            className="job-listing-card"
            data-modalidad={job.data.modalidad}
            data-nivel={job.data.nivel}
            data-technology={job.data.technology}
        >
         <div>
            <h3>
                <Link href={`/trabajos/${job.id}`} className={styles.title}>
                    {job.titulo}
                </Link>
            </h3>
            <small>{job.empresa} | {job.ubicacion}</small>
            <p>{job.descripcion}</p>
         </div>
         <div className={styles.actions}>
            <Link href={`/trabajos/${job.id}`} className={styles.detalles}>
                Ver detalles
            </Link>
            <JobCardApplyBoton jobId={job.id} />
            <JobCardBotonFavorito jobId={job.id} />
         </div>
        </article>
    )
}