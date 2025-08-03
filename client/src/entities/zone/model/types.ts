export interface Zone {
    id: string,
    name: string,
    openTime: string
    closeTime: string
    tables: Table[]
    imageUrl:string
}

export interface Table{
    id: number
    number: number
    label: string
    posX: number
    posY: number
    width: number
    height: number
    seats: number
    isActive: boolean
    type:'table'|'vip'|'bar'|'scena'
    
}