import { Link as NavLink } from "react-router-dom"

export function Link({href, children, ...restDeProps }) {

    
 return(
    <NavLink to={href} {...restDeProps}>
        {children}
    </NavLink>
 )
}