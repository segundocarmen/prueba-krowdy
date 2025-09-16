import type { CustomAlertInterface } from "./alert.interface";
import './style.scss'

const CustomAlert = ({text,type="success"}: CustomAlertInterface) => {
    return(
        <div className={`custom-alert alert-${type}`}>
            <p> {text} </p>
        </div>
    )
}

export default CustomAlert;