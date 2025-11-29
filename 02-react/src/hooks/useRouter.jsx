import { useEffect, useState } from "react";

export function useRouter() {
    const [pathActual, setPathActual] = useState(window.location.pathname)

    useEffect(() => {
        const manejoCambioUbicacion = () => {
          setPathActual(window.location.pathname)
        }
    
        window.addEventListener('popstate', manejoCambioUbicacion);
    
        return () => {
        window.removeEventListener('popstate', manejoCambioUbicacion);      
        }   
      
      }, [])

      function navegarA(path) {
        window.history.pushState({}, '', path)
        window.dispatchEvent(new PopStateEvent('popstate'))
      }

      return {
        pathActual,
        navegarA
      }
    
}