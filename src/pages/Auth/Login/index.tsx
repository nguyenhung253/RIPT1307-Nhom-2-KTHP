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

import styles from './index.less';

const { Title, Text } = Typography;

export default function LoginPage() {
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
            />
          </Form.Item>

          <Form.Item>
            <Input.Password
              size="large"
              prefix={<LockOutlined />}
              placeholder="Mật khẩu"
            />
          </Form.Item>

          <div className={styles.options}>
            <Checkbox>Ghi nhớ đăng nhập</Checkbox>

            <a href="/auth/forgot">
              Quên mật khẩu?
            </a>
          </div>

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
            Đăng nhập
          </Button>

          <Divider plain>
            hoặc tiếp tục với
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
          Chưa có tài khoản?{' '}
          <a href="/auth/register">
            Đăng ký ngay
          </a>
        </div>
      </div>
    </div>
  );
}