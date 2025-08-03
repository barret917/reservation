export type Zone = {
  id: string;
  name: string;
  imageUrl: string;
  openTime: string;
  closeTime: string;
};

export type ZoneSlice = {
  zones: Zone[];
  addZone: (zone: Zone) => void;
  setZones: (zones: Zone[]) => void;
};