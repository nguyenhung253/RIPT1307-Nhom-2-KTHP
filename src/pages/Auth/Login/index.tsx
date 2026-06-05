import {
  LockOutlined,
  MailOutlined,
  GithubOutlined,
  GoogleOutlined,
} from '@ant-design/icons';

import { history } from '@umijs/max';
import {
  Button,
  Checkbox,
  Divider,
  Form,
  Input,
  Typography,
} from 'antd';

import { useState } from 'react';
import styles from './index.less';
import { useAuthModel } from '@/models/authModel';

const { Title, Text, Link } = Typography;

export default function LoginPage() {
  const { login, loading } = useAuthModel();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);

  const handleLogin = async () => {
    const res = await login({
      email,
      password,
      remember,
    });

    if (res) {
      history.push('/home');
      window.location.reload();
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
            Đăng nhập
          </Title>

          <Text className={styles.subtitle}>
            Chào mừng quay trở lại
          </Text>
        </div>

        <Form layout="vertical">
          <Form.Item>
            <Input
              size="large"
              prefix={<MailOutlined />}
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Item>

          <Form.Item>
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Item>

          <div className={styles.options}>
            <Checkbox
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            >
              Ghi nhớ đăng nhập
            </Checkbox>

            <Link
              onClick={() => history.push('/auth/forgot')}
            >
              Quên mật khẩu?
            </Link>
          </div>

          <Button
            type="primary"
            block
            size="large"
            loading={loading}
            className={styles.loginBtn}
            onClick={handleLogin}
          >
            Đăng nhập
          </Button>

          <Divider plain>
            hoặc tiếp tục với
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
          <span>Chưa có tài khoản? </span>

          <Link
            className={styles.registerLink}
            onClick={() =>
              history.push('/auth/register')
            }
          >
            Đăng ký ngay
          </Link>
        </div>
      </div>
    </div>
  );
}