import { BookingForm } from '../../features/booking/components/BookingForm';
import { TableBillyardGrid } from '@/features/table/components/TableBillyardGrid';
export const BillyardPage = () => {
  return (
    <div>
      <BookingForm />
      <TableBillyardGrid />
    </div>
  );
};
