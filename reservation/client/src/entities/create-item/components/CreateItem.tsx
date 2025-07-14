import { Rnd } from 'react-rnd';
import styled from 'styled-components';
import { Prop } from '../model/type';

export const RndItem = ({ updatePosition, updateSize, item }: Prop) => {
  return (
    <Rnd
      bounds="parent"
      position={{ x: item.x, y: item.y }}
      size={{ width: item.width, height: item.height }}
      enableResizing={{
        top: true,
        left: true,
        right: true,
        bottom: true,
        topLeft: true,
        topRight: true,
        bottomLeft: true,
        bottomRight: true,
      }}
      onDragStop={(e, d) => {
        updatePosition(item.id, d.x, d.y);
      }}
      onResizeStop={(e, dir, ref, delta, position) => {
        const newWidth = parseFloat(ref.style.width);
        const newHeight = parseFloat(ref.style.height);
        updateSize(item.id, newWidth, newHeight);
        updatePosition(item.id, position.x, position.y);
      }}
    >
      <InnerCard>
        <NameCard>{item.name}</NameCard>
        <Seats>{item.seats ? `${item.seats} мест` : null}</Seats>
        <NameType>{item.type}</NameType>
      </InnerCard>
    </Rnd>
  );
};

const WrapperRnd = styled.div`
  min-height: 100vh;
  height: auto;
  width: 100vw;
  overflow-x: hidden;
  overflow-y: auto;
  position: relative;
`;

const InnerCard = styled.div`
  background: white;
  height: 100%;
  width: 100%;
  border-radius: 15px;
  text-align: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;
const NameCard = styled.p`
  margin: 0;
`;
const NameType = styled.p`
  margin: 0;
`;
const Seats = styled.p`
  margin: 0;
`;
interface Props {
  arr: string[];
  target: string;
}

function BinarSearch(arr: any, target: any) {
  let left = arr[0];
  let right = arr.length - 1;
  while (left <= right) {
    let middle = Math.floor(left + right / 2);

    if (arr[middle] === target) {
      return middle;
    }

    if (arr[middle] < target) {
      left = middle + 1;
    } else {
      right = middle - 1;
    }
  }
}

const arr = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
