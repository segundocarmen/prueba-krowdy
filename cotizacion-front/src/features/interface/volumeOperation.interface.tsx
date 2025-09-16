import type { OperationInterface } from "./operation.interface";
import type { VolumeInterface } from "./volume.interface";

export interface VolumeOperationInterface {
    operation: OperationInterface;
    volume: VolumeInterface;
    price: number;
    created_at: string;
    updated_at: string;
}