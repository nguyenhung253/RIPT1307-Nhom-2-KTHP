import { MailOutlined } from '@ant-design/icons';
import { history } from '@umijs/max';
import {
  Button,
  Form,
  Input,
  Typography,
} from 'antd';

import { useState } from 'react';
import styles from './index.less';
import { useAuthModel } from '@/models/authModel';

const { Title, Text } = Typography;

export default function ForgotPasswordPage() {
  const { forgotPassword, loading } = useAuthModel();

  const [email, setEmail] = useState('');

  const handleSubmit = async () => {
    const res = await forgotPassword({ email });

    if (res !== false) {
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
            Quên mật khẩu
          </Title>

          <Text className={styles.subtitle}>
            Nhập email để nhận liên kết đặt lại mật khẩu
          </Text>
        </div>

        <Form layout="vertical" onFinish={handleSubmit}>
          <Form.Item>
            <Input
              size="large"
              prefix={<MailOutlined />}
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Item>

          <Button
            type="primary"
            block
            size="large"
            loading={loading}
            htmlType="submit"
            className={styles.button}
          >
            Gửi yêu cầu
          </Button>
        </Form>

        <div className={styles.footer}>
          Quay lại{' '}
          <span
            className={styles.link}
            onClick={() => history.push('/login')}
          >
            Đăng nhập
          </span>
        </div>
      </div>
    </div>
  );
}