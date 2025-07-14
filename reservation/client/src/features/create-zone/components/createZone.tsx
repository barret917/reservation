import { Button, Form, Input, Upload, TimePicker, message } from 'antd';
import styled from 'styled-components';
import { ImageUploader } from '@/shared/components/ImageUploader/ImageUploader';
import { useMutation } from '@tanstack/react-query';
import { createZone } from '../api/createZone';
import { useState } from 'react';
import { useStore } from '@/shared/model/store/store';
import { useNavigate } from 'react-router-dom';


export const CreateZoneForm = () => {
  const addZone = useStore(state => state.addZone);
  const [imageUrl, setImageUrl] = useState('');
  const navigate=useNavigate()
  const format = 'HH:mm';
  const [form] = Form.useForm();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: createZone,
  });

  const handleCreateZone = async (value: any) => {
    if (!imageUrl) {
      message.error('Сначала загрузите изображение');
      return;
    }

    const payload = {
      name: value.name,
      openTime: value.openTime.format('HH:mm'),
      closeTime: value.closeTime.format('HH:mm'),
      imageUrl,
    };
    console.log(payload);
    try {
      const res = await mutateAsync(payload);
      if (res) {
        addZone(res);
         form.resetFields();
        message.success('Зона успешно создана');
        navigate('/canvas', { state: { res } }) 
        
      };
     
    } catch (error) {
      console.error('Ошибка создания зоны', error);
    }
  };

  return (
    <>
      <Wrapper>
        <Title>Создание зоны</Title>

        <StyledForm form={form} layout="vertical" onFinish={handleCreateZone}>
          <Form.Item
            label="Название зоны"
            name="name"
            rules={[{ required: true, message: 'Введите название' }]}
          >
            <StyledInput placeholder="Например: Караоке, Бильярд" />
          </Form.Item>

          <Form.Item label="Изображение зоны" required>
            <ImageUploader onUpload={setImageUrl} />
          </Form.Item>

          <Form.Item
            label="Время открытия"
            name="openTime"
            rules={[{ required: true, message: 'Выберите время открытия' }]}
          >
            <TimePicker format={format} />
          </Form.Item>

          <Form.Item
            label="Время закрытия"
            name="closeTime"
            rules={[{ required: true, message: 'Выберите время закрытия' }]}
          >
            <TimePicker format={format} />
          </Form.Item>
      

          <Form.Item>
            <SubmitButton type="primary" htmlType="submit" loading={isPending}>
              {isPending ? 'Создается' : 'Создать'}
            </SubmitButton>
          </Form.Item>
        </StyledForm>
      </Wrapper>
    
    </>
  );
};

const Wrapper = styled.div`
  max-width: 600px;
  margin: 40px auto;
  padding: 32px;
  background-color: #1c1c1e;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
  color: #fff;
`;

const Title = styled.h2`
  color: #fff;
  text-align: center;
  margin-bottom: 24px;
`;

const StyledForm = styled(Form)`
  .ant-form-item-label > label {
    color: #ccc;
  }
`;

const StyledInput = styled(Input)`
  background-color: #ccccd8;
  border: none;
  color: #110e0e;

  &:focus,
  &:hover {
    border-color: #4096ff;
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
  }
`;

const StyledUpload = styled(Upload)`
  .ant-upload {
    background-color: #2c2c2e;
    padding: 12px;
    border-radius: 8px;
    color: #fff;

    &:hover {
      border-color: #4096ff;
    }
  }

  .ant-upload-list-item-name {
    color: white;
  }
`;

const SubmitButton = styled(Button)`
  width: 100%;
  height: 40px;
  background: #1677ff;
  border: none;
  border-radius: 8px;

  &:hover {
    background: #4096ff;
  }
`;

const TextImg = styled.p`
  color: white;
  margin: 0 0 10px;
`;
