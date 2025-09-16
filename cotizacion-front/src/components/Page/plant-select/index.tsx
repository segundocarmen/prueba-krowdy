/* eslint-disable @typescript-eslint/no-explicit-any */
import type { PlantInterface } from "../../../features/interface/plants.interface";
import { usePlantStore } from "../../../store/plant";
import './style.scss'

interface Props {
    plants: PlantInterface[]
}

const PlantSelectComponent = ({plants}:Props) => {
    const setPlant = usePlantStore(state => state.setSelected)

    const SelectPlant = (plant: string) => {
        const selected = plants.find(item => item.id === plant);
        if(selected) setPlant(selected);
    }

    return(
        <div className="w-full flex px-3 mt-2"> 
            <select onChange={(e:any)=>{SelectPlant(e.target.value)}} name="plantSelect" id="plantSelect" className="w-full py-2 px-1 bg-white border border-b-gray-400">
                <option value="">Seleccione una planta</option>
                {
                    plants.map((item)=> {
                        return(
                            <option key={item.id} value={item.id}> {item.name} (planta) </option>
                        )
                    })
                }
            </select>
        </div>
    )
}

export default PlantSelectComponent;