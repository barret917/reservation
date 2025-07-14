// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import styled from 'styled-components';
// import { getZoneItems } from './api';
// import { green } from '@cloudinary/url-gen/actions/adjust';

// export const BookingPage: React.FC = () => {
//   const { zoneId } = useParams<{ zoneId: string }>();
//   const zid = Number(zoneId);

//   const [selectedFloor, setSelectedFloor] = useState(1);
//   const [items, setItems] = useState<any[]>([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [activeCardId,setActiveCardId] = useState<number|null>(null);

//   useEffect(() => {
//     if (isNaN(zid)) return;
//     setIsLoading(true);
//     getZoneItems(zid)
//       .then(data => setItems(Array.isArray(data) ? data : []))
//       .catch(() => setItems([]))
//       .finally(() => setIsLoading(false));
//   }, [zid]);

//   if (isLoading) return <div>Загрузка элементов...</div>;

//   const handleBookingCard = (id:number|null) => {
   
//  }
//   return (
//     <Container>
//       <FloorSwitcher>
//         <SwitchButton
//           active={selectedFloor === 1}
//           onClick={() => setSelectedFloor(1)}
//         >
//           Этаж 1
//         </SwitchButton>
//         <SwitchButton
//           active={selectedFloor === 2}
//           onClick={() => setSelectedFloor(2)}
//         >
//           Этаж 2
//         </SwitchButton>
//       </FloorSwitcher>

//       <Canvas>
//         {items
//           .filter(item => item.floor === selectedFloor)
//           .map(item => (
//             <StaticCard
//               key={item.id}
//               x={item.x}
//               y={item.y}
//               w={item.width}
//               h={item.height}
//               onClick={() => setActiveCardId(item.id)}
//               active={item.id === activeCardId}
//             >
//               <CardTitle>{item.label || item.name}</CardTitle>
//               <CardType>{item.type}</CardType>
//               {item.seats != null && <CardSeats>{item.seats} мест</CardSeats>}
//             </StaticCard>
//           ))}
//       </Canvas>
//       <ReservationBtn
//         onClick={() =>
//           activeCardId !== null && handleBookingCard(activeCardId)
//         }
//       >
//         Забронировать
//       </ReservationBtn>
//     </Container>
//   );
// };

// const Container = styled.div`
//   display: flex;
//   flex-direction: column;
//   height: 100vh;
// `;

// const FloorSwitcher = styled.div`
//   display: flex;
//   gap: 8px;
//   padding: 16px;
//   justify-content: center;
// `;

// const SwitchButton = styled.button<{ active: boolean }>`
//   padding: 8px 16px;
//   border: none;
//   background: ${p => (p.active ? '#555' : '#ccc')};
//   color: white;
//   cursor: pointer;
// `;

// const Canvas = styled.div`
//   flex: 1;
//   position: relative;
//   background: #222222;
//   overflow: hidden;
// `;

// const StaticCard = styled.div<{
//   x: number;
//   y: number;
//   w: number;
//   h: number;
//   active: boolean;
// }>`
//   position: absolute;
//   left: ${p => p.x * 100}%;
//   top: ${p => p.y * 100}%;

//   width: ${p => p.w * 100}%;
//   aspect-ratio: ${p => p.w / p.h};

//   border-radius: 12px;
//   background: ${props => (props.active ? '#d1ffe0' : 'white')};
//   border: 2px solid ${props => (props.active ? '#00cc66' : 'transparent')};
//   box-shadow: ${props =>
//     props.active
//       ? '0 0 0 3px rgba(0, 204, 102, 0.3)'
//       : '0 2px 6px rgba(0, 0, 0, 0.15)'};

//   transition: background 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease,
//     border 0.2s ease;

//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   align-items: center;
//   overflow: hidden;
//   cursor: pointer;

//   &:hover {
//     ${props =>
//       !props.active &&
//       `
//       background: #e6f7ff;
//       box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
//       transform: scale(1.03);
//       border: 2px solid #7ca8d1;
//     `}
//   }
// `;


// const CardTitle = styled.div`
//   font-weight: bold;
//   font-size: 1rem;
//   margin: 0;
// `;

// const CardType = styled.div`
//   color: #555;
//   font-size: 0.9rem;
//   margin-top: 4px;
// `;

// const CardSeats = styled.div`
//   color: #333;
//   font-size: 0.8rem;
//   margin-top: 4px;
// `;

// const ReservationBtn=styled.div`
//     position:absolute;
//     right:10px;
//     top:15px;
//     background:green;
//     padding:5px 10px;
//     border-radius:5px;
//     color:white;
//     cursor:pointer;
// `
// const Button = styled.button`
//   color: #bf4f74;
//   border: 2px solid #bf4f74;
//   border-radius: 3px;
//   padding: 0.5em 1em;
//   cursor:pointer;
// `;

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { getZoneItems } from './api';
import axios from 'axios';
import { parse, setMinutes, format } from 'date-fns';

// BookingPage — выбор карточки и переход к форме
export const BookingPage: React.FC = () => {
  const { zoneId } = useParams<{ zoneId?: string }>();
  const zid = zoneId ? parseInt(zoneId, 10) : NaN;

  const [selectedFloor, setSelectedFloor] = useState(1);
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);

  useEffect(() => {
    if (isNaN(zid)) return;
    setIsLoading(true);
    getZoneItems(zid)
      .then(data => setItems(Array.isArray(data) ? data : []))
      .catch(() => setItems([]))
      .finally(() => setIsLoading(false));
  }, [zid]);

  if (selectedCardId !== null) {
    return (
      <Container>
        <BookingForm
          placeId={zid}
          cardId={selectedCardId}
          onCancel={() => setSelectedCardId(null)}
        />
      </Container>
    );
  }

  if (isLoading) return <Message>Загрузка...</Message>;

  return (
    <Container>
      <FloorSwitcher>
        <SwitchButton
          active={selectedFloor === 1}
          onClick={() => setSelectedFloor(1)}
        >
          Этаж 1
        </SwitchButton>
        <SwitchButton
          active={selectedFloor === 2}
          onClick={() => setSelectedFloor(2)}
        >
          Этаж 2
        </SwitchButton>
      </FloorSwitcher>

      <Canvas>
        {items
          .filter(item => item.floor === selectedFloor)
          .map(item => (
            <StaticCard
              key={item.id}
              x={item.x}
              y={item.y}
              w={item.width}
              h={item.height}
              onClick={() => setSelectedCardId(item.id)}
            >
              <CardTitle>{item.label || item.name}</CardTitle>
              <CardType>{item.type}</CardType>
              {item.seats != null && <CardSeats>{item.seats} мест</CardSeats>}
            </StaticCard>
          ))}
      </Canvas>
    </Container>
  );
};

// Упрощённая BookingForm в том же файле
interface BookingFormProps {
  placeId: number;
  cardId: number;
  onCancel: () => void;
}
export const BookingForm: React.FC<BookingFormProps> = ({
  placeId,
  cardId,
  onCancel,
}) => {
  const [date, setDate] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );
  const [blocked, setBlocked] = useState<Array<{ from: string; to: string }>>(
    []
  );
  const [slots, setSlots] = useState<string[]>([]);
  const [start, setStart] = useState<string>('');
  const [end, setEnd] = useState<string>('');

  useEffect(() => {
    const base = new Date(`${date}T00:00:00`);
    const arr: string[] = [];
    for (let m = 0; m < 24 * 60; m += 15) {
      arr.push(format(setMinutes(base, m), 'HH:mm'));
    }
    setSlots(arr);
  }, [date]);

  useEffect(() => {
    axios
      .get('/api/reservations', {
        params: { place: placeId, card: cardId, date },
      })
      .then(res => setBlocked(res.data.reserved))
      .catch(() => setBlocked([]));
  }, [date, placeId, cardId]);

  const isDisabled = (t: string) => {
    const tt = parse(t, 'HH:mm', new Date());
    return blocked.some(({ from, to }) => {
      const f = parse(from, 'HH:mm', new Date());
      const toT = parse(to, 'HH:mm', new Date());
      return tt >= f && tt < toT;
    });
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Бронирование ${date} с ${start} по ${end}`);
    onCancel();
  };

  return (
    <Form onSubmit={submit}>
      <Row>
        <Label>Дата</Label>
        <Input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
      </Row>
      <Row>
        <Label>С</Label>
        <Select value={start} onChange={e => setStart(e.target.value)}>
          <option value="">--</option>
          {slots.map(s => (
            <option key={s} value={s} disabled={Boolean(isDisabled(s))}>
              {s}
            </option>
          ))}
        </Select>
      </Row>
      <Row>
        <Label>По</Label>
        <Select value={end} onChange={e => setEnd(e.target.value)}>
          <option value="">--</option>
          {slots.map(s => {
            // disable if slot is blocked or before start time
            const disableEnd: boolean =
              isDisabled(s) || (start !== '' && s <= start);
            return (
              <option key={s} value={s} disabled={Boolean(disableEnd)}>
                {s}
              </option>
            );
          })}
        </Select>
      </Row>
      <BtnRow>
        <Btn type="button" onClick={onCancel}>
          Отмена
        </Btn>
        <Btn primary type="submit" disabled={start === '' || end === ''}>
          ОК
        </Btn>
      </BtnRow>
    </Form>
  );
};

// Стили
const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: #f5f5f5;
`;
const Message = styled.div`
  padding: 20px;
  text-align: center;
`;
const FloorSwitcher = styled.div`
  display: flex;
  gap: 8px;
  padding: 16px;
  justify-content: center;
`;
const SwitchButton = styled.button<{ active: boolean }>`
  padding: 8px 16px;
  border: none;
  background: ${p => (p.active ? '#555' : '#ccc')};
  color: #fff;
  cursor: pointer;
`;
const Canvas = styled.div`
  flex: 1;
  position: relative;
  background: #222;
`;
const StaticCard = styled.div<{ x: number; y: number; w: number; h: number }>`
  position: absolute;
  left: ${p => p.x * 100}%;
  top: ${p => p.y * 100}%;
  width: ${p => p.w * 100}%;
  aspect-ratio: ${p => p.w / p.h};
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  &:hover {
    transform: scale(1.05);
  }
`;
const CardTitle = styled.div`
  font-weight: bold;
`;
const CardType = styled.div`
  font-size: 0.85rem;
  color: #666;
`;
const CardSeats = styled.div`
  font-size: 0.8rem;
  color: #333;
  margin-top: 4px;
`;
const Form = styled.form`
  max-width: 360px;
  margin: 40px auto;
  padding: 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
`;
const Row = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 12px;
`;
const Label = styled.label`
  width: 50px;
`;
const Input = styled.input`
  flex: 1;
  padding: 6px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;
const Select = styled.select`
  flex: 1;
  padding: 6px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;
const BtnRow = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 16px;
`;
const Btn = styled.button<{ primary?: boolean }>`
  padding: 8px 12px;
  border: ${p => (p.primary ? 'none' : '1px solid #aaa')};
  background: ${({ primary }) => (primary ? '#28a745' : 'transparent')};
  color: ${({ primary }) => (primary ? '#fff' : '#333')};
  border-radius: 4px;
  cursor: pointer;
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
