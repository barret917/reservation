import React from 'react';
import { Form, DatePicker, Button, message,TimePicker } from 'antd';
import styled from 'styled-components';
import dayjs from 'dayjs';
import { useBookingStore } from '../model/bookingStore';

const Wrapper = styled.div`
  max-width: 420px;
  margin: 0 auto;
  padding: 24px;
 
  border-radius: 12px;
 
  color: #fff;

  .ant-form-item-label > label {
    color: #fff;
  }

  .ant-picker {
    background-color: #333;
    border-color: #555;
    color: #fff;
  }

  .ant-picker input {
    color: #fff;
  }

  .ant-picker-panel {
    background-color: #2a2a2a;
    color: #fff;
  }

  .ant-picker-cell-inner {
    color: white;
  }

  .ant-picker-cell:hover .ant-picker-cell-inner {
    background-color: #3a3a3a;
  }

  .ant-picker-cell-selected .ant-picker-cell-inner {
    background-color: #1890ff;
    color: white;
  }
`;

export const BookingForm: React.FC = () => {
  const [form] = Form.useForm();

  const date = useBookingStore(s => s.date);
  const setDate = useBookingStore(s => s.setDate);
  const tableId = useBookingStore(s => s.tableId);
  const zoneId = useBookingStore(s => s.zoneId);

  const onFinish = () => {
    if (!date || !tableId || !zoneId) {
      message.warning('Пожалуйста, выберите дату и стол');
      return;
    }

    const data = {
      date,
      zone: zoneId,
      table: tableId,
    };

    console.log('Отправляем на сервер:', data);
    message.success('Бронирование отправлено!');
    form.resetFields();
  };

  return (
    <Wrapper>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Form.Item
          label="Выберите дату"
          name="date"
          rules={[{ required: true, message: 'Пожалуйста, выберите дату' }]}
        >
          <DatePicker
            style={{ width: '100%' }}
            onChange={value =>
              setDate(value ? dayjs(value).format('YYYY-MM-DD') : null)
            }
            value={date ? dayjs(date, 'YYYY-MM-DD') : null}
          />
        </Form.Item>
        <Form.Item>
          <TimePicker
         
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            disabled={!date || !tableId}
            style={{
              width: '100%',
              fontWeight: 600,
              backgroundColor: '#1890ff',
              borderColor: '#1890ff',
            }}
          >
            Подтвердить
          </Button>
        </Form.Item>
      </Form>
    </Wrapper>
  );
};
