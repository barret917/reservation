export interface BookingStore {
  date: string | null;
  zoneId: string | null;
  tableId: string | null;
  setDate: (date: string | null) => void;
  setZoneId: (zoneId: string | null) => void;
  setTableId: (tableId: string | null) => void;
}
