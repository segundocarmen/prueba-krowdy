import {create} from 'zustand';
import type { PlantInterface } from '../features/interface/plants.interface';

interface Iplant {
    selected: PlantInterface | null,
    setSelected: (select: PlantInterface) => void
}

export const usePlantStore = create<Iplant>( (set) => ({
    selected: null,
    setSelected: (select: PlantInterface ) => set({ selected: select }),
}));