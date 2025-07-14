import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useBookingStore } from '../../booking/model/bookingStore';

// Столы PlayStation-зоны
const psTables = [
  { number: 'PlayStation, 2 комната', top: 60.39, left: 267.43, width: 77.64 },
  {
    number: 'PlayStation, 3 комната',
    top: 112.15,
    left: 267.43,
    width: 77.64,
  },
  { number: 'БАР', top: 215.67, left: 8.63, width: 163.91 },
];

export const TablePlayStationGrid: React.FC = () => {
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
      {psTables.map((table, index) => (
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
        backgroundColor: active && number !== 'БАР' ? 'rgb(24, 156, 21)' : 'rgb(48, 48, 48)',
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
  width: 353.7px;
  margin-left: auto;
  margin-right: auto;
`;

const TableStyled = styled.div`
  height: 43.1341px;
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
  font-size: 13px;
  text-align: center;
`;
