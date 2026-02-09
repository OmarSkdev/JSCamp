import { useContext, useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router"
import { Link } from "../components/Link"
import snarkdown from 'snarkdown'

import styles from '../pages/Detalle.module.css'

import { useAuthStore } from "../src/store/authStore"
import { useFavoritesStore } from "../src/store/favoriteStore"

function JobSection({ title, content }) {
    const html = snarkdown(content)

    return (
        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
                {title}
            </h2>

            <div className={`${styles.sectionContent} prose`} dangerouslySetInnerHTML={{
                __html: html
            }} />
        
            
        </section>        
    )
}

function DetailPageBreadCrumb ({ job }) {
    return (
        <div className={styles.container}>
            <nav className={styles.breadcrumb}>
                <Link
                    href="/search"
                    className={styles.breadcrumbButton}
                >
                    Empleos
                </Link>
                <span className={styles.breadcrumbSeparator}>/</span>
                <span className={styles.breadcrumbCurrent}>{job.titulo}</span>
            </nav>

        </div>
    )
}

function DetallePageHeader ({ job }) {
    return (
        <>
        <header className={styles.header}>
            <h1 className={styles.title}>
                {job.titulo}
            </h1>
            <p className={styles.meta}>
                {job.empresa} · {job.ubicacion}
            </p>
        </header>
        <DetalleAplicarBoton />
        <DetalleBotonFavorito jobId={job.id}/>
        </>
    )
}

function DetalleAplicarBoton() {
    const { isLoggedIn } = useAuthStore()
    return (
        <button disabled={!isLoggedIn} className={styles.applyButton}>
            {isLoggedIn ? "Aplicar ahora" : "Iniciar sesión para aplicar"}
        </button>
    )
}

function DetalleBotonFavorito( {jobId} ) {
    const { isFavorite, toogleFavorite } = useFavoritesStore()

    return (
        <button
            onClick={() => toogleFavorite(jobId)}
            aria-label={isFavorite(jobId) ? 'Remover de Favoritos' : 'Agregar a favoritos'}
        >
            {isFavorite(jobId) ? '❤️' : '🤍'}
        </button>
    )
}


  function DetallesTrabajo() {
    const { jobId } = useParams()
    const navegar = useNavigate()

    const [ job, setJob ] = useState(null)
    const [ loading, setLoading ] = useState(false)
    const [ error, setError] = useState(null)

    useEffect(() => {
        fetch(`https://jscamp-api.vercel.app/api/jobs/${jobId}`)
        .then(response => {
            if (!response.ok) throw new Error('jOB no encontrado')
                return response.json()
        })
        .then(json => {
            setJob(json)
        })
        .catch(err => {
            setError(err.message)
            
        })
        .finally(() => {
            setLoading(false)
        })
    }, [jobId])

    if (loading) {
        return <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem'}}>
            <div className={styles.loading}>
                <p className={styles.loadingText}>Cargando...</p>
            </div>
        </div>
    }

    if (error || !job) {
        return (
            <div className={styles.notFound}>
                <h1>Oferta no encontrada</h1>
                <p>Puede que esta oferta haya caducado o que la URL no sea correcta.</p>
                <button onClick={() => navegar('/')}>
                    Volver a la lista de empleos
                </button>

            </div>
        )
    }
    
    return (
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem'}}>
            <DetailPageBreadCrumb job={job} />
            <DetallePageHeader job={job} />

            
           

                <JobSection title="Descripción del puesto" content={job.content.description}/>
                <JobSection title="Responsabilidades" content={job.content.responsibilities} />
                <JobSection title="Requisitos" content={job.content.requirements}/>
                <JobSection title="Acerca de la empresa" content={job.content.about} />

            
        </div>
    )
}

export default DetallesTrabajo;