
import { Form, Input, Button as AntButton, Card as AntCard } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import styled from 'styled-components';

export type AdminCredentials = {
  username: string;
  password: string;
};

type Props = {
  onSubmit: (values: AdminCredentials) => void;
  loading?: boolean;
};

const Card = styled(AntCard)`
  max-width: 400px;
  margin: 72px auto;
  padding: 32px 24px;
  background: #1f2633;
  border-radius: 8px;
  border: none;
`;

const Title = styled.h2`
  color: #ffffff;
  text-align: center;
  margin-bottom: 24px;
`;

const Button = styled(AntButton)`
  background: #e87c5b;
  border-color: #e87c5b;
  font-weight: 600;

  &:hover,
  &:focus {
    background: #f39578;
    border-color: #f39578;
  }
`;



export const AdminLoginForm = ({ onSubmit, loading = false }: Props) => (
  <Card >
    <Title>Admin Login</Title>

    <Form
      layout="vertical"
      name="admin-login"
      onFinish={onSubmit}
      requiredMark={false}
    >
      <Form.Item
        label="Username"
        name="username"
        rules={[{ required: true, message: 'Enter your username' }]}
      >
        <Input
          prefix={<UserOutlined />}
          placeholder="admin@example.com"
          size="large"
          autoComplete="username"
        />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        rules={[{ required: true, message: 'Enter your password' }]}
      >
        <Input.Password
          prefix={<LockOutlined />}
          placeholder="••••••••"
          size="large"
          autoComplete="current-password"
        />
      </Form.Item>

      <Form.Item>
        <Button
          type="primary"
          htmlType="submit"
          block
          size="large"
          loading={loading}
        >
          Sign in
        </Button>
      </Form.Item>
    </Form>
  </Card>
);
