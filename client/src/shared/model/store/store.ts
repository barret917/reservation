import { create } from "zustand";
import { AppStore } from "./type";
import { createZoneSlice } from "@/features/create-zone/model/createZoneSliceStore";
import { zoneCanvasSlice } from "@/features/zone-constructor/model/slice";

export const useStore =create<AppStore> ()((...args) => ({
    ...createZoneSlice(...args),
    ...zoneCanvasSlice(...args)
}))