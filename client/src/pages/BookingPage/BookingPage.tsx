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
import axios, { AxiosError } from 'axios';
import { parse, setMinutes, format, isValid } from 'date-fns';

// BookingPage — выбор карточки и переход к форме
export const BookingPage: React.FC = () => {
  const { zoneId } = useParams<{ zoneId?: string }>();
  const zid = zoneId ? parseInt(zoneId, 10) : NaN;

  const [selectedFloor, setSelectedFloor] = useState(1);
  const [items, setItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [showBookingForm, setShowBookingForm] = useState(false);

  useEffect(() => {
    if (isNaN(zid)) return;
    setIsLoading(true);
    getZoneItems(zid)
      .then(data => {
        const itemsArray = Array.isArray(data) ? data : [];
        setItems(itemsArray);
        console.log('Загружены элементы зоны:', itemsArray);
      })
      .catch(error => {
        console.error('Ошибка при загрузке элементов зоны:', error);
        setItems([]);
      })
      .finally(() => setIsLoading(false));
  }, [zid]);

  const handleBookingClick = () => {
    if (selectedCardId !== null && !isNaN(zid)) {
      setShowBookingForm(true);
    }
  };

  const handleCloseForm = () => {
    setShowBookingForm(false);
    setSelectedCardId(null);
  };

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

      <Canvas
        onClick={e => {
          // Если кликнули на сам Canvas (не на карточку), сбрасываем выбор
          if (e.target === e.currentTarget) {
            setSelectedCardId(null);
          }
        }}
      >
        {items
          .filter(item => item.floor === selectedFloor)
          .map(item => (
            <StaticCard
              key={item.id}
              x={item.x}
              y={item.y}
              w={item.width}
              h={item.height}
              active={item.id === selectedCardId}
              onClick={() => setSelectedCardId(item.id)}
            >
              <CardTitle>{item.label || item.name}</CardTitle>
              <CardType>{item.type}</CardType>
              {item.seats != null && <CardSeats>{item.seats} мест</CardSeats>}
            </StaticCard>
          ))}
      </Canvas>

      {/* Фиксированная кнопка бронирования */}
      {selectedCardId !== null && (
        <FixedBookingButton onClick={handleBookingClick}>
          Забронировать
        </FixedBookingButton>
      )}

      {/* Модальное окно с формой бронирования */}
      {showBookingForm && (
        <ModalOverlay onClick={handleCloseForm}>
          <ModalContent onClick={e => e.stopPropagation()}>
            <ModalHeader>
              <ModalTitle>Бронирование</ModalTitle>
              <CloseButton onClick={handleCloseForm}>×</CloseButton>
            </ModalHeader>
            {selectedCardId !== null && (
              <BookingForm
                placeId={zid}
                cardId={selectedCardId}
                onCancel={handleCloseForm}
              />
            )}
          </ModalContent>
        </ModalOverlay>
      )}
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
  const [userName, setUserName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');

  useEffect(() => {
    const base = new Date(`${date}T00:00:00`);
    const arr: string[] = [];
    for (let m = 0; m < 24 * 60; m += 15) {
      arr.push(format(setMinutes(base, m), 'HH:mm'));
    }
    setSlots(arr);
  }, [date]);

  useEffect(() => {
    if (placeId && cardId && date) {
      axios
        .get('/api/reservations', {
          params: { place: placeId, card: cardId, date },
        })
        .then(res => {
          const reserved = res.data?.reserved || [];
          setBlocked(Array.isArray(reserved) ? reserved : []);
        })
        .catch((error: AxiosError) => {
          console.error('Ошибка при загрузке забронированного времени:', error);
          setBlocked([]);
        });
    } else {
      setBlocked([]);
    }
  }, [date, placeId, cardId]);

  const isDisabled = (t: string) => {
    try {
      const tt = parse(t, 'HH:mm', new Date());
      if (!isValid(tt)) return false;

      return blocked.some(({ from, to }) => {
        try {
          const f = parse(from, 'HH:mm', new Date());
          const toT = parse(to, 'HH:mm', new Date());
          return isValid(f) && isValid(toT) && tt >= f && tt < toT;
        } catch {
          return false;
        }
      });
    } catch {
      return false;
    }
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !phone.trim() || !start || !end) {
      alert('Пожалуйста, заполните все поля');
      return;
    }
    alert(`Бронирование ${date} с ${start} по ${end} для ${userName}`);
    onCancel();
  };

  return (
    <FormContainer onSubmit={submit}>
      <FormSection>
        <SectionTitle>Выберите дату и время</SectionTitle>

        <FormField>
          <FieldLabel>Дата</FieldLabel>
          <StyledInput
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            min={new Date().toISOString().slice(0, 10)}
          />
        </FormField>

        <TimeRow>
          <FormField>
            <FieldLabel>Время начала</FieldLabel>
            <StyledSelect
              value={start}
              onChange={e => setStart(e.target.value)}
            >
              <option value="">Выберите время</option>
              {slots.map(s => (
                <option key={s} value={s} disabled={Boolean(isDisabled(s))}>
                  {s}
                </option>
              ))}
            </StyledSelect>
          </FormField>

          <FormField>
            <FieldLabel>Время окончания</FieldLabel>
            <StyledSelect value={end} onChange={e => setEnd(e.target.value)}>
              <option value="">Выберите время</option>
              {slots.map(s => {
                const disableEnd: boolean =
                  isDisabled(s) || (start !== '' && s <= start);
                return (
                  <option key={s} value={s} disabled={Boolean(disableEnd)}>
                    {s}
                  </option>
                );
              })}
            </StyledSelect>
          </FormField>
        </TimeRow>
      </FormSection>

      <FormSection>
        <SectionTitle>Контактная информация</SectionTitle>

        <FormField>
          <FieldLabel>Ваше имя</FieldLabel>
          <StyledInput
            type="text"
            value={userName}
            onChange={e => setUserName(e.target.value)}
            placeholder="Введите ваше имя"
            required
          />
        </FormField>

        <FormField>
          <FieldLabel>Номер телефона</FieldLabel>
          <StyledInput
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="+7 (999) 123-45-67"
            required
          />
        </FormField>
      </FormSection>

      <ButtonRow>
        <CancelButton type="button" onClick={onCancel}>
          Отмена
        </CancelButton>
        <SubmitButton
          type="submit"
          disabled={!userName.trim() || !phone.trim() || !start || !end}
        >
          Забронировать
        </SubmitButton>
      </ButtonRow>
    </FormContainer>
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
const StaticCard = styled.div<{
  x: number;
  y: number;
  w: number;
  h: number;
  active?: boolean;
}>`
  position: absolute;
  left: ${p => p.x * 100}%;
  top: ${p => p.y * 100}%;
  width: ${p => p.w * 100}%;
  aspect-ratio: ${p => p.w / p.h};
  background: ${props => (props.active ? '#e8f5e8' : '#fff')};
  border: 2px solid ${props => (props.active ? '#4CAF50' : 'transparent')};
  border-radius: 8px;
  box-shadow: ${props =>
    props.active
      ? '0 4px 12px rgba(76, 175, 80, 0.3)'
      : '0 2px 6px rgba(0, 0, 0, 0.15)'};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    ${props =>
      !props.active &&
      `
      background: #f0f8f0;
      border: 2px solid #81c784;
    `}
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

const FixedBookingButton = styled.button`
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 50px;
  padding: 16px 32px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
  transition: all 0.3s ease;
  z-index: 1000;

  &:hover {
    background: #45a049;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(76, 175, 80, 0.4);
  }

  &:active {
    transform: translateY(0);
  }

  /* Адаптивность для мобильных устройств */
  @media (max-width: 768px) {
    bottom: 16px;
    right: 16px;
    padding: 14px 28px;
    font-size: 14px;
  }

  @media (max-width: 480px) {
    bottom: 12px;
    right: 12px;
    padding: 12px 24px;
    font-size: 13px;
  }
`;

// Модальное окно
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;

  @media (max-width: 768px) {
    padding: 16px;
  }

  @media (max-width: 480px) {
    padding: 12px;
  }
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 16px;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  animation: modalSlideIn 0.3s ease;

  @keyframes modalSlideIn {
    from {
      opacity: 0;
      transform: translateY(-20px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 24px 0 24px;
  border-bottom: 1px solid #e0e0e0;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 20px 20px 0 20px;
  }

  @media (max-width: 480px) {
    padding: 16px 16px 0 16px;
  }
`;

const ModalTitle = styled.h2`
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  color: #333;

  @media (max-width: 768px) {
    font-size: 20px;
  }

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 28px;
  color: #999;
  cursor: pointer;
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;

  &:hover {
    background: #f5f5f5;
    color: #666;
  }

  @media (max-width: 768px) {
    font-size: 24px;
    width: 28px;
    height: 28px;
  }
`;

// Стили для новой формы
const FormContainer = styled.form`
  padding: 0 24px 24px 24px;

  @media (max-width: 768px) {
    padding: 0 20px 20px 20px;
  }

  @media (max-width: 480px) {
    padding: 0 16px 16px 16px;
  }
`;

const FormSection = styled.div`
  margin-bottom: 32px;

  @media (max-width: 768px) {
    margin-bottom: 24px;
  }
`;

const SectionTitle = styled.h3`
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 600;
  color: #333;

  @media (max-width: 768px) {
    font-size: 16px;
    margin-bottom: 16px;
  }
`;

const FormField = styled.div`
  margin-bottom: 20px;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`;

const FieldLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
  font-size: 14px;

  @media (max-width: 768px) {
    font-size: 13px;
    margin-bottom: 6px;
  }
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.2s ease;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #4caf50;
    box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.1);
  }

  &::placeholder {
    color: #999;
  }

  @media (max-width: 768px) {
    padding: 10px 14px;
    font-size: 16px; // Предотвращает зум на iOS
  }
`;

const StyledSelect = styled.select`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
  box-sizing: border-box;

  &:focus {
    outline: none;
    border-color: #4caf50;
    box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.1);
  }

  @media (max-width: 768px) {
    padding: 10px 14px;
    font-size: 16px; // Предотвращает зум на iOS
  }
`;

const TimeRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 12px;
  }
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 32px;

  @media (max-width: 768px) {
    margin-top: 24px;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    gap: 8px;
  }
`;

const CancelButton = styled.button`
  padding: 12px 24px;
  border: 2px solid #e0e0e0;
  background: white;
  color: #666;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    border-color: #ccc;
    background: #f9f9f9;
  }

  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 14px;
  }
`;

const SubmitButton = styled.button`
  padding: 12px 24px;
  border: none;
  background: #4caf50;
  color: white;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover:not(:disabled) {
    background: #45a049;
    transform: translateY(-1px);
  }

  &:disabled {
    background: #ccc;
    cursor: not-allowed;
    transform: none;
  }

  @media (max-width: 768px) {
    padding: 10px 20px;
    font-size: 14px;
  }
`;
