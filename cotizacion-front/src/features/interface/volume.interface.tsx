import type { VolumeOperationInterface } from "./volumeOperation.interface";

export interface VolumeInterface {
    id: string;
    name: string,
    code: string;
    count_kg: number;
    created_at: string;
    updated_at: string;
    operations: VolumeOperationInterface[];
}

export interface ResponseVolumes {
    volumes: VolumeInterface[];
}