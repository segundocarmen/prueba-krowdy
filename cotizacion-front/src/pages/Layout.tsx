/* eslint-disable @typescript-eslint/no-explicit-any */
import { GQL_Request } from "../features/config/getData";
import { Outlet } from "react-router-dom";
import SidebarComponent from "../components/Page/sidebar";
import PlantSelectComponent from "../components/Page/plant-select";
import { PlantsQuery } from "../querys/layout";
import { useEffect, useState } from "react";
import type { PlantInterface, ResponsePlants} from "../features/interface/plants.interface";
import { useAlertStore } from "../store/application";
import CustomAlert from "../components/custom-alert";
import './layout.scss';

const MainLayout = () => {
    const alertData = useAlertStore(state => state.alert);
    const [plants, setPlants] = useState<PlantInterface[]>([]);

    const GetPlants = async() => {
        const {data} = await GQL_Request(PlantsQuery);
        const {plants}: ResponsePlants = data;
        setPlants(plants)
    }

    useEffect(()=> {
        GetPlants()
    },[])

    return(
        <main className="flex">
            <div className="sidebar-wrapper flex flex-col">
                <PlantSelectComponent plants={plants} />
                <SidebarComponent />
            </div>
            <div className="content-wrapper">
                <Outlet />
            </div>
            {alertData.show && <CustomAlert text={alertData.text} type={alertData.type} />}
        </main>
    )
}

export default MainLayout;