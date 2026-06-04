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
} from 'antd';

import styles from './index.less';

const { Title, Text } = Typography;

export default function RegisterPage() {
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
            />
          </Form.Item>

          <Form.Item>
            <Input
              size="large"
              prefix={<MailOutlined />}
              placeholder="Email"
            />
          </Form.Item>

          <Form.Item>
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Mật khẩu"
            />
          </Form.Item>

          <Form.Item>
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Xác nhận mật khẩu"
            />
          </Form.Item>

          <Button
            type="primary"
            block
            size="large"
            className={styles.button}
            onClick={() => {
              localStorage.setItem(
                'token',
                'demo-token',
              );

              history.push('/home');
              window.location.reload();
            }}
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
            >
              Google
            </Button>

            <Button
              icon={<GithubOutlined />}
              size="large"
            >
              GitHub
            </Button>
          </div>
        </Form>

        <div className={styles.footer}>
          Đã có tài khoản?{' '}
          <a href="/login">
            Đăng nhập ngay
          </a>
        </div>
      </div>
    </div>
  );
}