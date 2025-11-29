import { useRouter } from "../src/hooks/useRouter";

export function Route ({ path, component: Component }) {
    const { pathActual } = useRouter()

    if (pathActual !== path) return null

    return <Component />
}