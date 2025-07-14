export interface ZoneItem{
    idZone: any;
    id: string;
    name: string;
    floor: number;
    x: number;
    y: number;
    width: number;
    height: number;
    type?: string;
    seats?: number;
}

export interface ZoneItemType{
    items: ZoneItem[],
    updatePosition: (id: string, x: number, y: number) => void,
    updateSize:(id:string,width:number,height:number)=>void
    removeItem: (id:string) => void,
    addItem: (item: ZoneItem) => void,
    clearItems:()=>void
}