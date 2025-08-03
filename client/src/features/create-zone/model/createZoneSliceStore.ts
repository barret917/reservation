import { StateCreator } from 'zustand';
import { ZoneSlice } from './type';

export const createZoneSlice: StateCreator<
  ZoneSlice,
  [],
  [],
  ZoneSlice
> = set => ({
  zones: [],
  addZone: zone => set(state => ({ zones: [...state.zones, zone] })),
  setZones: zones => set(() => ({ zones })),
});
