import styled from 'styled-components';
import { useStore } from '@/shared/model/store/store';
import { RndItem } from '@/entities/create-item/components/CreateItem';
import { Button, Form } from 'antd';
import { useState, useRef } from 'react';
import { ModalComponentAnt } from './ZoneItemModal';
import { useLocation } from 'react-router-dom';
import { zones } from '../model/api';

interface CreateItemForm {
  name: string;
  type: string;
  floor: number;
  seats: number;
}

export const ZoneCanvas = () => {
  const { updatePosition, updateSize, items, removeItem, addItem,clearItems } = useStore(
    state => state
  );
  console.log(items);

  const [openModal, setOpenModal] = useState(false);
  const [selectedFloor, setSelectedFloor] = useState<number>(1);
  const [form] = Form.useForm();
  const parentRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const dataCreateZone = location.state?.res;

  if (!dataCreateZone) {
    return <div>Не удалось загрузить данные зоны</div>;
  }

  const handleCreateItem = (values: CreateItemForm) => {
    const newItem = {
      id: Date.now().toString(),
      name: values.name,
      x: 50,
      y: 50,
      width: 200,
      height: 100,
      type: values.type,
      floor: values.floor,
      seats: values.seats,
      idZone: dataCreateZone.id,
    };
    addItem(newItem);
    form.resetFields();
    setOpenModal(false);
  };

 

  const handleSaveCanvas = async () => {
    
    const cw = parentRef.current
      ? parentRef.current.clientWidth
      : window.innerWidth;
    const ch = parentRef.current
      ? parentRef.current.clientHeight
      : window.innerHeight;

    
    const payload = items.map(item => ({
      id: item.id,
      name: item.name,
      type: item.type,
      floor: item.floor,
      seats: item.seats,
      idZone: item.idZone,
    
      x: +(item.x / cw).toFixed(4),
      y: +(item.y / ch).toFixed(4),
      width: +(item.width / cw).toFixed(4),
      height: +(item.height / ch).toFixed(4),
    }));

   console.log(payload)
    try {
      const response = await zones(payload);
     
        clearItems()
      
      console.log('Сохранено');
    } catch (err) {
      console.error('Ошибка при сохранении', err);
    }
  };

  return (
    <div>
      <FloorHeader>
        <FloorSwitcher>
          <Button
            type={selectedFloor === 1 ? 'primary' : 'default'}
            onClick={() => setSelectedFloor(1)}
          >
            1 этаж
          </Button>
          <Button
            type={selectedFloor === 2 ? 'primary' : 'default'}
            onClick={() => setSelectedFloor(2)}
          >
            2 этаж
          </Button>
        </FloorSwitcher>
        <ButtonAnt onClick={() => setOpenModal(true)}>Добавить</ButtonAnt>
        <ButtonSave onClick={handleSaveCanvas}>Сохранить</ButtonSave>
      </FloorHeader>

      <Wrapper ref={parentRef}>
        {items
          .filter(i => i.floor === selectedFloor)
          .map(item => (
            <RndItem
              key={item.id}
              item={item}
              updatePosition={updatePosition}
              updateSize={updateSize}
              selectedFloor={selectedFloor}
              parentRef={parentRef}
            />
          ))}
      </Wrapper>

      <ModalComponentAnt
        setOpenModal={setOpenModal}
        openModal={openModal}
        handleCreateItem={handleCreateItem}
        form={form}
      />
    </div>
  );
};

const Wrapper = styled.div`
  width: 100%;
  height: 100vh;
  background: #5a5555;
  position: relative;
  overflow-x: hidden;
`;
const ButtonAnt = styled(Button)`
  position: absolute;
  right: 10px;
  top: 25px;
  z-index: 10000;
`;
const FloorSwitcher = styled.div`
  display: flex;
  gap: 8px;
  padding: 12px;
  justify-content: center;
`;

const FloorHeader = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  padding: 12px;
`;

const ButtonSave = styled(Button)`
  position: absolute;
  right: 120px;
  top: 25px;
  z-index: 10000;
`;
