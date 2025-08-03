import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useBookingStore } from '../../booking/model/bookingStore';

const predefinedTables = [
  { number: 'Пул, 1 VIP комната', top: 14.63, left: 453.65 },
  { number: 'Пул, 4 стол', top: 278.05, left: 453.65 },
  { number: 'Пул, 5 стол', top: 365.85, left: 453.65 },
  { number: 'Русский бильярд, 6 стол', top: 364.63, left: 307.31 },
  { number: 'Русский бильярд, 7 стол', top: 102.43, left: 307.31 },
  { number: 'Русский бильярд, 8 стол', top: 190.24, left: 307.31 },
  { number: 'Русский бильярд, 9 стол', top: 278.05, left: 307.31 },
  { number: 'Русский бильярд, 10 VIP комната', top: 14.63, left: 160.97 },
  { number: 'Русский бильярд, 11 стол', top: 102.43, left: 160.97 },
  { number: 'Русский бильярд, 12 стол', top: 190.24, left: 160.97 },
  { number: 'Русский бильярд, 13 стол', top: 102.43, left: 14.63 },
  { number: 'Русский бильярд, 14 стол', top: 190.24, left: 14.63 },
  { number: 'БАР', top: 365.85, left: 14.63, width: 278.05 },
];

export const TableBillyardGrid: React.FC = () => {
  const { zoneId } = useParams<{ zoneId: string }>();
  const setZone = useBookingStore(s => s.setZoneId);
  const setTable = useBookingStore(s => s.setTableId);
  const selectedTable = useBookingStore(s => s.tableId);

  useEffect(() => {
    if (zoneId) setZone(zoneId);
  }, [zoneId]);

  const handleClick = (number: string) => {
    setTable(number);
  };

  return (
    <Wrapper>
      {predefinedTables.map((table, index) => (
        <TableButton
          key={index}
          number={table.number}
          top={table.top}
          left={table.left}
          width={table.width}
          active={selectedTable === table.number}
          onClick={() => handleClick(table.number)}
        />
      ))}
    </Wrapper>
  );
};

type TableButtonProps = {
  number: string;
  top: number;
  left: number;
  width?: number;
  active?: boolean;
  onClick?: () => void;
};

const TableButton: React.FC<TableButtonProps> = ({
  number,
  top,
  left,
  width,
  active,
  onClick,
}) => {
  return (
    <TableStyled
      onClick={onClick}
      style={{
        top: `${top}px`,
        left: `${left}px`,
        width: width ? `${width}px` : '131.707px',
        backgroundColor:
          active && number != 'БАР' ? 'rgb(24, 156, 21)' : 'rgb(48, 48, 48)',
        cursor: 'pointer',
      }}
    >
      <Text>{number}</Text>
    </TableStyled>
  );
};

const Wrapper = styled.div`
  position: relative;
  margin-top: 30px;
  width: 600px;
  margin-left: auto;
  margin-right: auto;
  text-align: center;
`;

const TableStyled = styled.div`
  height: 73.1707px;
  border-radius: 10px;
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: none;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
  transition: background-color 0.3s ease;
`;

const Text = styled.p`
  color: white;
  font-weight: 500;
  padding: 0 10px;

  @media (max-width: 600px) {
    font-size: 14px;
  }
`;
