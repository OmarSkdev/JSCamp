import { useEffect, useState } from "react";
import { useNavigate, useLocation } from 'react-router-dom';

export function useRouter() {
    // const [pathActual, setPathActual] = useState(window.location.pathname)
    const navegar = useNavigate()
    const ubicacion = useLocation()

  /*   useEffect(() => {
        const manejoCambioUbicacion = () => {
          setPathActual(window.location.pathname)
        }
    
        window.addEventListener('popstate', manejoCambioUbicacion);
    
        return () => {
        window.removeEventListener('popstate', manejoCambioUbicacion);      
        }   
      
    }, []) */

      function navegarA(path) {
        /* window.history.pushState({}, '', path)
        window.dispatchEvent(new PopStateEvent('popstate')) */
        navegar(path)
      }

      return {
        pathActual: ubicacion.pathname,
        navegarA
      }
    
}