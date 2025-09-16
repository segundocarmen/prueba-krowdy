/* eslint-disable @typescript-eslint/no-unused-expressions */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { GQL_Request } from "../../features/config/getData";
import type { OperationInterface, ResponseOperationDetail, ResponseOperationsbyPlant } from "../../features/interface/operation.interface";
import type { ResponseVolumes, VolumeInterface } from "../../features/interface/volume.interface";
import { OperationsByPlantQuery, OperationsDetailQuery, SaveAssignationQuery } from "../../querys/operation";
import { VolumesQuery } from "../../querys/volume";
import CustomButton from "../../components/custom-buttom";
import { usePlantStore } from "../../store/plant";
import { useAlertStore } from "../../store/application";

interface ValuesDetail {
    volume: string;
    price: number;
}

interface Values {
    operation: string;
    details: ValuesDetail[]
}

const CostAssign = () => {
    const setAlert = useAlertStore(state => state.setAlert)
    const plantSelected = usePlantStore(state => state.selected);
    const [selectedOperation, setSelectedOperation] = useState<string>('');
    const [operations, setOperations] = useState<OperationInterface[]>([]);
    const [volumes, setVolumes] = useState<VolumeInterface[]>([]);
    const [values, setValues] = useState<Values>({
        operation: '',
        details: []
    });

    useEffect(()=>{
        if(plantSelected){
            GetOperations()
        }
    },[plantSelected])

    const GetOperationDetails = async(id: string) => {
        const {data} = await GQL_Request(OperationsDetailQuery,{operationId: id});
        const {operation: operationList}: ResponseOperationDetail = data;
        const {volumes: volumesData} = operationList;
        if(volumesData.length > 0){
            volumesData.map((item)=>{
                if(item.price !== 0){
                    let valuesList = {...values};
                    const {details} = valuesList;
                    const index = details?.findIndex(el => el.volume === item.volume.id);
                    if(details && index >= 0){
                        details[index].price = parseFloat(item.price.toString());
                    }
                    valuesList = {operation: id, details};
                    setValues(valuesList)
                }
            })
        }else{
            ClearVolumes(volumes, id)
        }
        
        // setOperations(operation)
    }

    useEffect(()=>{
        if(selectedOperation){
            setValues({...values, operation: selectedOperation});
            GetOperationDetails(selectedOperation)
        }
    },[selectedOperation])

    const GetOperations = async() => {
        const {data} = await GQL_Request(OperationsByPlantQuery,{operationsByPlantId: plantSelected?.id});
        const {operationsByPlant}: ResponseOperationsbyPlant = data;
        setOperations(operationsByPlant)
    }

    const GetVolumes = async() => {
        const {data} = await GQL_Request(VolumesQuery);
        const {volumes}:ResponseVolumes = data;
        setVolumes(volumes)
        ClearVolumes(volumes)
    }

    const ClearVolumes = (volumes: VolumeInterface[], id: string = '') => {
        const valuesData:ValuesDetail[] = volumes.map((item) => {
            return {volume: item.id, price: 0}
        })
        setValues({operation: id || '', details: valuesData});
    }

    useEffect(()=> {
        GetVolumes()
    },[])

    const Changeprice = (e:any) => {
        const value = e.target.value;
        const id = e.target.id.substring(6,e.target.id.length);
        let valuesList = {...values};
        const {details,operation} = valuesList;
        const index = details?.findIndex(item => item.volume === id);
        if(details && index >= 0){
            details[index].price = parseFloat(value);
        }
        valuesList = {operation, details};
        setValues(valuesList)
    }

    const SaveData = async() => {
        if(!selectedOperation){
            setAlert({show: true, text: 'Debes seleccionar una operación asociada a una planta', type:"error"})
            return;
        }

        const {success,error} = await GQL_Request(SaveAssignationQuery,{input: {...values}})
        if(success){
            setAlert({show: true, text: 'Registro exitoso', type: "success"})
        }else{
            setAlert({show: true, text: error, type: "error"})
        }
    }

    return(
        <div className="p-4 bg-white mt-4">
            <select name="operation" id="operation" onChange={(e:any)=>{setSelectedOperation(e.target.value)}}>
                <option value="">Seleccionar operación</option>
                {
                    operations.map((item)=> {
                        return(
                            <option key={item.id} value={item.id}> {item.name} </option>
                        )
                    })
                }
            </select>
            <div className="w-[700px] my-4">
                <div className="flex flex-row">
                    {
                        volumes.map((item) => {
                            return(
                                <div key={item.id} className="w-20 text-center mx-1">
                                    {item.name}
                                    <input
                                        id={`price_${item.id}`}
                                        type="number"
                                        className="w-full border text-center rounded-sm py-1 px-2 font-bold text-blue-700"
                                        onChange={(e:any)=>{Changeprice(e)}}
                                        value={values?.details.find(el => el.volume === item.id)?.price}
                                    />
                                </div>  
                            )
                        })
                    }
                </div>
            </div>
            <CustomButton type="primary" onClick={SaveData}> Grabar datos</CustomButton>
        </div>
    )
}

export default CostAssign;