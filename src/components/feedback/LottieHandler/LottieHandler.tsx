import Lottie from 'lottie-react'
import empty from '../../../assets /lottieFiles/Empty box.json'
import notFound from "../../../assets /lottieFiles/Lonely 404.json"
import error from '../../../assets /lottieFiles/error.json'
import loading from '../../../assets /lottieFiles/loading.json'
import success from '../../../assets /lottieFiles/Success Check.json'



const lottieFiles = {
    empty,
    notFound,
    error,
    loading,
    success
}
type LottieHandlerProps={
    type:keyof typeof lottieFiles,
    message?:string
}
const LottieHandler = ({type,message}:LottieHandlerProps) => {
    const errorStyle=type==="error"?{color:"red" ,fontSize:"1.5rem"}:{color:"black" ,fontSize:"1rem"}
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '400px',
            padding: '2rem 0'
        }}>
            <Lottie animationData={lottieFiles[type]} style={{width:'300px' ,height:'150px'}} />
            {message && <h3 style={errorStyle}>{message}</h3>}

        </div>
    )
}
export default LottieHandler
