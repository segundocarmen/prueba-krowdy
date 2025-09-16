import type { UserInterface } from "./user.interface";

export interface PlantInterface { 
    id: string;
    name: string;
    description: string;
    created_at: string;
    updated_at: string;
    user: UserInterface;
}

export interface ResponsePlants {
    plants: PlantInterface[];
}
