import { RefObject } from "react";

export interface Prop {
    item: {
        seats?: number;
        id: string,
        name: string,
        width: number,
        height: number,
        x: number,
        y: number,
        type?: string,
        item?:any
        
    },
    updatePosition: (id: string, x: number, y: number) => void,
    updateSize: (id: string, width: number, height: number) => void
    selectedFloor: number
    parentRef:RefObject<any>
}