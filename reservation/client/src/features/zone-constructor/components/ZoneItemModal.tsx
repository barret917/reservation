import { Form, Input, Modal, Select } from 'antd';
import styled from 'styled-components';

type Props = {
  openModal: boolean;
  setOpenModal: (value: boolean) => void;
  handleCreateItem: (values: any) => void;
  form: any;
};

export const ModalComponentAnt = ({
  openModal,
  setOpenModal,
  handleCreateItem,
  form,
}: Props) => {
  return (
    <Modal
      title={<h3 style={{ textAlign: 'center' }}>Создание карточки</h3>}
      open={openModal}
      onCancel={() => setOpenModal(false)}
      footer={
        <ButtonCreateItem onClick={() => form.submit()}>
          Создать
        </ButtonCreateItem>
      }
    >
      <Form layout="vertical" onFinish={handleCreateItem} form={form}>
        <Form.Item
          label="Название"
          rules={[{ required: true, message: 'Введите название карточки' }]}
          name="name"
        >
          <Input placeholder="Стол,Бар,Бокс" />
        </Form.Item>

        <Form.Item label="Тип" required name="type">
          <Input placeholder="VIP,Лаудж зона" />
        </Form.Item>
        <Form.Item name="floor" initialValue={1} rules={[{required:true,message:'Укажите этаж'}]}>
          <Select>
            <Select.Option value={1}>1 этаж</Select.Option>
            <Select.Option value={2}>2 этаж</Select.Option>
          </Select>
              </Form.Item>
              <Form.Item label="Количество мест" name="seats">
                  <Input placeholder='Например 6'/>
              </Form.Item>
      </Form>
    </Modal>
  );
};

const ButtonCreateItem = styled.button`
  padding: 5px 15px;
  border: none;
  background: #d7cdcd;
  cursor: pointer;
  border-radius: 5px;
`;
