import {create} from 'zustand';

interface AlertInterface {
    show: boolean;
    text: string;
    type: "info" | "warning" | "success" | "error";
}

interface Iapplication {
    alert: AlertInterface,
    setAlert: (data: AlertInterface) => void
}

export const useAlertStore = create<Iapplication>( (set) => ({
    alert: {show: false, text: '', type: 'success'},
    setAlert: (data: AlertInterface ) => {
        set({ alert: data })
        if(data.show){
            setTimeout(()=>{
                set({alert: {show: false, text: '', type: 'success'}})
            },3000)
        }
    }
}));