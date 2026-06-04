import { MailOutlined } from '@ant-design/icons';
import { history } from '@umijs/max';
import {
  Button,
  Form,
  Input,
  Typography,
} from 'antd';

import styles from './index.less';

const { Title, Text } = Typography;

export default function ForgotPasswordPage() {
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
            Quên mật khẩu
          </Title>

          <Text className={styles.subtitle}>
            Nhập email để nhận liên kết đặt lại mật khẩu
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

          <Button
            type="primary"
            block
            size="large"
            className={styles.button}
            onClick={() => {
              history.push('/login');
            }}
          >
            Gửi yêu cầu
          </Button>
        </Form>

        <div className={styles.footer}>
          Quay lại{' '}
          <a href="/login">
            Đăng nhập
          </a>
        </div>
      </div>
    </div>
  );
}