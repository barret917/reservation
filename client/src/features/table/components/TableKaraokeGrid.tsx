import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useBookingStore } from '../../booking/model/bookingStore';

const karaokeTables = [
  {
    number: '1 стол',
    top: 278.05,
    left: 160.98,
    width: 131.707,
    height: 73.1707,
    seats: 2,
    floor: 1,
  },
  {
    number: '4 стол',
    top: 278.05,
    left: 14.63,
    width: 131.707,
    height: 73.1707,
    seats: 4,
    floor: 1,
  },
  {
    number: '3 стол',
    top: 190.244,
    left: 14.63,
    width: 131.707,
    height: 73.1707,
    seats: 6,
    floor: 1,
  },
  {
    number: '5 стол',
    top: 190.244,
    left: 160.98,
    width: 131.707,
    height: 73.1707,
    seats: 2,
    floor: 1,
  },
  {
    number: '6 стол',
    top: 278.05,
    left: 307.317,
    width: 131.707,
    height: 73.1707,
    seats: 3,
    floor: 1,
  },
  {
    number: '7 стол',
    top: 278.05,
    left: 453.659,
    width: 131.707,
    height: 73.1707,
    seats: 4,
    floor: 1,
  },
  {
    number: '8 стол',
    top: 190.244,
    left: 307.317,
    width: 131.707,
    height: 73.1707,
    seats: 2,
    floor: 1,
  },
  {
    number: '9 стол',
    top: 190.244,
    left: 453.659,
    width: 131.707,
    height: 73.1707,
    seats: 5,
    floor: 1,
  },
  {
    number: '10 стол',
    top: 102.439,
    left: 14.63,
    width: 131.707,
    height: 73.1707,
    seats: 3,
    floor: 1,
  },
  {
    number: 'СЦЕНА',
    top: 102.439,
    left: 160.976,
    width: 278.049,
    height: 73.1707,
    seats: 0,
    floor: 1,
  },

  {
    number: '11 стол',
    top: 278.049,
    left: 365.854,
    width: 102.439,
    height: 73.1707,
    seats: 4,
    floor: 2,
  },
  {
    number: '12 стол',
    top: 278.049,
    left: 248.78,
    width: 102.439,
    height: 73.1707,
    seats: 4,
    floor: 2,
  },
  {
    number: '13 стол',
    top: 278.049,
    left: 131.707,
    width: 102.439,
    height: 73.1707,
    seats: 4,
    floor: 2,
  },
  {
    number: '14 стол',
    top: 278.049,
    left: 14.6341,
    width: 102.439,
    height: 73.1707,
    seats: 5,
    floor: 2,
  },
  {
    number: '15 стол',
    top: 190.244,
    left: 14.6341,
    width: 102.439,
    height: 73.1707,
    seats: 5,
    floor: 2,
  },
  {
    number: '16 стол',
    top: 102.439,
    left: 14.6341,
    width: 102.439,
    height: 73.1707,
    seats: 5,
    floor: 2,
  },
  {
    number: '17 стол',
    top: 102.439,
    left: 131.707,
    width: 102.439,
    height: 73.1707,
    seats: 8,
    floor: 2,
  },
  {
    number: '18 стол',
    top: 102.439,
    left: 248.78,
    width: 102.439,
    height: 73.1707,
    seats: 4,
    floor: 2,
  },
  {
    number: '19 стол',
    top: 102.439,
    left: 365.854,
    width: 102.439,
    height: 73.1707,
    seats: 4,
    floor: 2,
  },
  {
    number: 'Караоке, 20 VIP комната',
    top: 102.439,
    left: 482.927,
    width: 102.439,
    height: 248.78,
    seats: 12,
    floor: 2,
  },
];

export const TableKaraokeGrid: React.FC = () => {
  const [floor, setFloor] = useState(1);
  const setTable = useBookingStore(s => s.setTableId);
  const selectedTable = useBookingStore(s => s.tableId);
  const setZone = useBookingStore(s => s.setZoneId);
  const zoneId = 'karaoke';

  useEffect(() => {
    setZone(zoneId);
  }, []);

  const filteredTables = karaokeTables.filter(table => table.floor === floor);

  return (
    <div>
      <FloorSelector>
        <button
          onClick={() => setFloor(1)}
          className={floor === 1 ? 'active' : ''}
        >
          1 этаж
        </button>
        <button
          onClick={() => setFloor(2)}
          className={floor === 2 ? 'active' : ''}
        >
          2 этаж
        </button>
      </FloorSelector>

      <Wrapper>
        {filteredTables.map((table, index) => (
          <TableStyled
            key={index}
            style={{
              top: `${table.top}px`,
              left: `${table.left}px`,
              width: `${table.width}px`,
              height: `${table.height}px`,
              backgroundColor:
                selectedTable === table.number
                  ? 'rgb(24, 156, 21)'
                  : 'rgb(48, 48, 48)',
              cursor: 'pointer',
            }}
            onClick={() => setTable(table.number)}
          >
            <Text>{table.number}</Text>
            {table.seats > 0 && <SeatsText>Мест: {table.seats}</SeatsText>}
          </TableStyled>
        ))}
      </Wrapper>
    </div>
  );
};

const Wrapper = styled.div`
  position: relative;
  margin: 30px auto 50px;
  width: 600px;
`;

const TableStyled = styled.div`
  position: absolute;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
  transition: background-color 0.3s ease;
`;

const Text = styled.p`
  font-weight: 500;
  text-align: center;
`;

const SeatsText = styled.p`
  font-size: 19px;
  margin-top: 5px;
`;

const FloorSelector = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 20px;

  button {
    margin: 0 10px;
    padding: 8px 16px;
    background: #ddd;
    border: none;
    border-radius: 6px;
    cursor: pointer;

    &.active {
      background: #189c15;
      color: white;
      font-weight: bold;
    }
  }
`;
