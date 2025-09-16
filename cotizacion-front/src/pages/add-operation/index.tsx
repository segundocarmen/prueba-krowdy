/* eslint-disable @typescript-eslint/no-explicit-any */
import { GQL_Request } from "../../features/config/getData";
import { SaveOperationQuery } from "../../querys/operation";
import { useAlertStore } from "../../store/application";
import { usePlantStore } from "../../store/plant";
import CustomForm from "../../components/custom-form";
import { AddOperationFormStructure } from "./form";

const AddOperation = () => {
    const setAlert = useAlertStore(state => state.setAlert)
    const plantSelected = usePlantStore(state => state.selected);
    
    const HandleSubmit = async(data:any) => {
        if(!plantSelected){
            setAlert({show: true, text: 'Debes seleccionar una planta', type:"error"})
            return;
        }
        const {success} = await GQL_Request(SaveOperationQuery,{input: {...data,plantId: plantSelected.id}})
        if(success){
            setAlert({show: true, text: 'Registro exitoso', type: "success"})
        }else{
            setAlert({show: true, text: 'Ocurrió un error', type: "error"})
        }
        
    }

    const HandleClear = () => {}

    return(
        <div className="w-full flex justify-center pt-4">
            <div className="w-[500px] bg-white p-4">
                <h1 className="w-full size-6 font-bold text-center">Agregar operación</h1>
                <CustomForm
                    fields={AddOperationFormStructure.fields}
                    okControl={{
                        text: 'Registrar',
                        controller: HandleSubmit
                    }}
                    cancelControl={{
                        text: 'Cancelar',
                        controller: HandleClear
                    }}
                    controlsOrientation="col"
                    
                />
            </div>
            
        </div>
    )
}

export default AddOperation;