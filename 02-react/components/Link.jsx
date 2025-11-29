import { useRouter } from "../src/hooks/useRouter"

export function Link({href, children, ...restDeProps }) {

    const { navegarA } = useRouter()

    const handleClick = (event) => {
        event.preventDefault()
        navegarA(href)

    }
 return(
    <a href={href} {...restDeProps} onClick={handleClick}>
        {children}
    </a>
 )
}