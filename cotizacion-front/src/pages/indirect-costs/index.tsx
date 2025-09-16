import { useNavigate } from "react-router-dom";
import CustomButton from "../../components/custom-buttom";
import { useEffect, useState } from "react";
import { GQL_Request } from "../../features/config/getData";
import { OperationsByPlantQuery } from "../../querys/operation";
import type { OperationInterface, ResponseOperationsbyPlant } from "../../features/interface/operation.interface";
import type { ResponseVolumes, VolumeInterface } from "../../features/interface/volume.interface";
import { VolumesQuery } from "../../querys/volume";
import { usePlantStore } from "../../store/plant";

const IndirectCostPage = () => {
    const navigate = useNavigate()
    const plantSelected = usePlantStore(state => state.selected);
    const [operations, setOperations] = useState<OperationInterface[]>([]);
    const [volumes, setVolumes] = useState<VolumeInterface[]>([]);

    const AddOperation = () => {
        navigate('/add-operation');
    }

    const AddVolume = () => {
        navigate('/add-volume');
    }

    const CostAssign = () => {
        navigate('/cost-assign');
    }

    const GetOperations = async() => {
        const {data} = await GQL_Request(OperationsByPlantQuery,{operationsByPlantId: plantSelected?.id});
        const {operationsByPlant}: ResponseOperationsbyPlant = data;
        setOperations(operationsByPlant)
    }

    const GetVolumes = async() => {
        const {data} = await GQL_Request(VolumesQuery);
        const {volumes}:ResponseVolumes = data;
        setVolumes(volumes)
    }

    useEffect(()=>{
        if(plantSelected){
            GetOperations()
        }
    },[plantSelected])

    useEffect(()=> {
        GetVolumes()
    },[])

    return(
        <div className="flex flex-col">
            <div className="flex justify-around py-2">
                <CustomButton onClick={AddOperation}> Agregar operación</CustomButton>
                <CustomButton onClick={AddVolume}> Agregar volúmenes</CustomButton>
                <CustomButton onClick={CostAssign}> Asignar costos</CustomButton>
            </div>
            <div className="p-8">
                <div className="flex flex-row">
                    <div className="w-32">
                        <div className="w-full bg-gray-700 text-white">
                            Operación
                        </div>
                        {
                            operations.map((item) => {
                                return(
                                    <div key={item.id} className="w-full bg-gray-300 text-gray-800">
                                        {item.name}
                                    </div>  
                                )
                            })
                        }
                    </div>
                    <div className="w-[calc(100%-8rem)] ">
                        <div className="flex flex-row">
                            {
                                volumes.map((item) => {
                                    return(
                                        <div key={item.id} className="w-full bg-gray-700 text-white text-center border border-y-0">
                                            {item.name}
                                        </div>  
                                    )
                                })
                            }
                        </div>
                        {
                            operations.map((item) => {
                                const sortedVolumes = item.volumes.sort((a, b) => a.volume.count_kg - b.volume.count_kg);
                                return(
                                    <div key={item.id} className="flex flex-row">
                                        {
                                            item.volumes.length > 0 ?
                                                sortedVolumes.map((el) => {
                                                    return(
                                                        <div key={`${item.id}_${el.volume.id}`} className="w-full bg-white text-gray-700 text-center">
                                                            {parseFloat(el.price.toString()).toFixed(2)}
                                                        </div>
                                                    )
                                                })
                                            :
                                            volumes.map((item) => {
                                                return(
                                                    <div key={item.id} className="w-full bg-white text-gray-700 text-center">
                                                        0.00
                                                    </div>  
                                                )
                                            })
                                        }
                                    </div> 
                                )
                            })
                        }
                        
                    </div>
                </div>

            </div>
        </div>
    )
}

export default IndirectCostPage;