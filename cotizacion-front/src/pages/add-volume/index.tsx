/* eslint-disable @typescript-eslint/no-explicit-any */
import { GQL_Request } from "../../features/config/getData";
import { SaveVolumeQuery } from "../../querys/volume";
import { useAlertStore } from "../../store/application";
import CustomForm from "../../components/custom-form";
import { AddVolumeFormStructure } from "./form";

const AddVolume = () => {
    const setAlert = useAlertStore(state => state.setAlert)
    
    const HandleSubmit = async (data:any) => {
        const {success} = await GQL_Request(SaveVolumeQuery,{input: data});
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
                <h1 className="w-full size-6 font-bold text-center">Agregar volúmen</h1>
                <CustomForm
                    fields={AddVolumeFormStructure.fields}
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

export default AddVolume;