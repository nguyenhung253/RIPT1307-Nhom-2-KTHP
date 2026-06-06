import {
  UserOutlined,
  MailOutlined,
  LockOutlined,
  GithubOutlined,
  GoogleOutlined,
} from '@ant-design/icons';

import { history } from '@umijs/max';
import {
  Button,
  Divider,
  Form,
  Input,
  Typography,
  message,
} from 'antd';

import { useState } from 'react';
import styles from './index.less';
import { useAuthModel } from '@/models/authModel';

const { Title, Text } = Typography;

export default function RegisterPage() {
  const { register, loading } = useAuthModel();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] =
    useState('');

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      message.error('Mật khẩu và xác nhận mật khẩu không khớp');
      return;
    }

    const res = await register({
      fullName: name,
      email,
      password,
      confirmPassword,
    });

    if (res) {
      history.push('/auth/login');
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.brand}>
            <img
              src="/qstack-logo.svg"
              alt="QStack"
              className={styles.brandLogo}
            />

            <span className={styles.brandText}>
              QStack
            </span>
          </div>

          <Title level={2} className={styles.title}>
            Tạo tài khoản
          </Title>

          <Text className={styles.subtitle}>
            Tham gia cộng đồng QStack
          </Text>
        </div>

        <Form layout="vertical">
          <Form.Item>
            <Input
              size="large"
              prefix={<UserOutlined />}
              placeholder="Họ và tên"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />
          </Form.Item>

          <Form.Item>
            <Input
              size="large"
              prefix={<MailOutlined />}
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </Form.Item>

          <Form.Item>
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
          </Form.Item>

          <Form.Item>
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Xác nhận mật khẩu"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
            />
          </Form.Item>

          <Button
            type="primary"
            block
            size="large"
            loading={loading}
            onClick={handleRegister}
            className={styles.button}
          >
            Tạo tài khoản
          </Button>

          <Divider plain>
            hoặc đăng ký với
          </Divider>

          <div className={styles.socials}>
            <Button
              icon={<GoogleOutlined />}
              size="large"
              block
            >
              Google
            </Button>

            <Button
              icon={<GithubOutlined />}
              size="large"
              block
            >
              GitHub
            </Button>
          </div>
        </Form>

        <div className={styles.footer}>
          Đã có tài khoản?{' '}
          <span
            className={styles.link}
            onClick={() =>
              history.push('/login')
            }
          >
            Đăng nhập ngay
          </span>
        </div>
      </div>
    </div>
  );
}