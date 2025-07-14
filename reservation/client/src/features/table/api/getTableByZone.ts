export const getTablesByZone = async (zoneId: string) =>
  Array.from({ length: 8 }).map((_, i) => ({
    id: i + 1,
    number: i + 1,
    isFree: Math.random() > 0.5,
  }));
