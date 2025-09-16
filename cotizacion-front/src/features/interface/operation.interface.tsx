import type { PlantInterface } from "./plants.interface";
import type { VolumeOperationInterface } from "./volumeOperation.interface";

export interface OperationInterface { 
    id: string;
    name: string;
    description: string;
    created_at: string;
    updated_at: string;
    plant: PlantInterface;
    volumes: VolumeOperationInterface[];
}

export interface ResponseOperations {
    operations: OperationInterface[];
}

export interface ResponseOperationsbyPlant {
    operationsByPlant: OperationInterface[];
}

export interface ResponseOperationDetail {
    operation: OperationInterface;
}