import { StateCreator } from "zustand"
import { ZoneItemType } from "./types"

export const zoneCanvasSlice: StateCreator<
  ZoneItemType,
  [],
  [],
  ZoneItemType
> = set => ({
  items: [],
  addItem: item => set(state => ({ items: [...state.items, item] })),

  clearItems:()=>set({items:[]}),
  
  updatePosition: (id: string, x: number, y: number) =>
    set(state => ({
      items: state.items.map(item =>
        item.id === id ? { ...item, x, y } : item
      ),
    })),
  updateSize: (id: string, width: number, height: number) =>
    set(state => ({
      items: state.items.map(item =>
        item.id === id ? { ...item, width, height } : item
      ),
    })),
    removeItem: (id: string) => set(state => ({
      items:state.items.filter(item=>item.id !== id)
    })),
    
});