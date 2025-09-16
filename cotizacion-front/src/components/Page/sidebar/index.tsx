import { Link, useLocation } from "react-router-dom";
import { options } from "./options";

const SidebarComponent = () => {
    const location = useLocation();

    return(
        <div className="w-full">
            <div className="w-full flex flex-col">
                {
                    options.map((item, index) => {
                        return(
                            <div key={item.id}> <Link className={`block py-2 px-4 ${location.pathname === item.path ? 'font-bold' : ''}`} to={item.path}>{index + 1}.- {item.text}</Link> </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default SidebarComponent;