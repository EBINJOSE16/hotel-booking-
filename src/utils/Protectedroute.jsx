import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

const Protectedroute=({children})=>{

    const {isAuthenticated}=useSelector((state)=>state.userstate)
    if(!isAuthenticated){
    return <Navigate to={'/login'}/>
    }
    return(
        <>
        {children}
        </>
    )
}
export default Protectedroute;