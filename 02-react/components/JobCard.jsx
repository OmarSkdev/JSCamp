import { useState } from "react"
import { Link } from "./Link"
import styles from "./JobCard.module.css"

export function JobCard( {job} ) {

    const[ isApplied, setIsApplied ] = useState(false)

    const manejoApplyClick = () => {
        setIsApplied(true)
    }

    const botonClasses = isApplied ? 'button-apply-job is-applied' : 'button-apply-job'
    const botonTexto = isApplied ? 'Aplicado' : 'Aplicar'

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
            <button className={botonClasses} onClick={manejoApplyClick}>{botonTexto}</button>
         </div>
        </article>
    )
}