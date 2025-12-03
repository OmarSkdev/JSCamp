import estilos from "./Paginacion.module.css"

export function Paginacion({ paginaActual= 1, totalPaginas=10, onPageChange}) {
    console.log('render Paginacion');
    

    const pages = Array.from({ length:totalPaginas }, (_, i) => i + 1)

    const isFirstPage = paginaActual === 1
    const isLastPage = paginaActual === totalPaginas

    const stylePrevButton = isFirstPage ? { pointerEvents: 'none', opacity: 0.5 } : {}
    const styleNextButton = isLastPage ? { pointerEvents: 'none', opacity: 0.5 } : {}

    const manejoPrevClick = (evento) => {
        evento.preventDefault()
        if (isFirstPage === false) {
            onPageChange(paginaActual - 1)
        }
    }

    const buildPageUrl = (page) => {
        const url = new URL(window.location)
        url.searchParams.set('pagina', page)
        return `${url.pathname}?${url.searchParams.toString()}`
    }

    const manejoNextClick = (evento) => {
        evento.preventDefault()
        if (isLastPage === false)
            onPageChange(paginaActual + 1)
    }
 
    const manejoCambioPagina = (evento, pagina) => {
        evento.preventDefault()
        if (pagina !== paginaActual) {
            onPageChange(pagina)
        }
    }

    return (
          <nav className={estilos.pagination}>
            
                    <button href={buildPageUrl(paginaActual - 1)} style={stylePrevButton} onClick={manejoPrevClick}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round" strokeLinejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M15 6l-6 6l6 6" />
                        </svg>
                    </button>
                   
            
            {pages.map(pagina => (
                <a key={pagina}
                 data-page={pagina}
                 href={buildPageUrl(pagina)}
                 className={paginaActual === pagina? estilos.isActive : ''}
                 onClick={(evento) => manejoCambioPagina(evento, pagina)}
                >
                    {pagina}
                </a>                 
            ))}
            
                <a href={buildPageUrl(paginaActual + 1)} style={styleNextButton} onClick={manejoNextClick}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                    strokeLinecap="round" strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M9 6l6 6l-6 6" />
                    </svg>
                </a>
            
            
        </nav>
    )
}