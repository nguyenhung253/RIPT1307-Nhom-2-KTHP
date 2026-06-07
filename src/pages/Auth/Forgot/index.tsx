import { MailOutlined, LockOutlined, KeyOutlined } from '@ant-design/icons';
import { history, useModel } from '@umijs/max';
import { Button, Form, Input, Typography, message } from 'antd';
import { useState } from 'react';
import styles from './index.less';

const { Title, Text } = Typography;

export default function ForgotPasswordPage() {
  const { forgotPassword, resetPassword, loading } = useModel('auth.auth');

  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSendEmail = async () => {
    if (!email) {
      message.error('Vui lòng nhập email');
      return;
    }
    const res = await forgotPassword({ email });
    if (res) {
      setIsSent(true);
    }
  };

  const handleResetPassword = async () => {
    if (!token) {
      message.error('Vui lòng nhập mã xác thực');
      return;
    }
    if (!newPassword) {
      message.error('Vui lòng nhập mật khẩu mới');
      return;
    }
    if (newPassword.length < 8) {
      message.error('Mật khẩu mới phải có tối thiểu 8 ký tự');
      return;
    }
    if (newPassword !== confirmPassword) {
      message.error('Xác nhận mật khẩu mới không trùng khớp');
      return;
    }
    const res = await resetPassword(token, newPassword);
    if (res) {
      history.push('/login');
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
            <span className={styles.brandText}>QStack</span>
          </div>

          <Title level={2} className={styles.title}>
            {isSent ? 'Đặt lại mật khẩu' : 'Quên mật khẩu'}
          </Title>

          <Text className={styles.subtitle}>
            {isSent
              ? 'Chúng tôi đã gửi mã OTP gồm 6 chữ số tới email của bạn. Vui lòng nhập mã và mật khẩu mới.'
              : 'Nhập email để nhận mã đặt lại mật khẩu'}
          </Text>
        </div>

        {!isSent ? (
          <Form layout="vertical" onFinish={handleSendEmail}>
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
        ) : (
          <Form layout="vertical" onFinish={handleResetPassword}>
            <Form.Item label="Mã xác thực (OTP)">
              <Input
                size="large"
                prefix={<KeyOutlined />}
                placeholder="Nhập mã xác thực 6 số"
                maxLength={6}
                value={token}
                onChange={(e) => setToken(e.target.value)}
              />
            </Form.Item>

            <Form.Item label="Mật khẩu mới">
              <Input.Password
                size="large"
                prefix={<LockOutlined />}
                placeholder="Mật khẩu mới (tối thiểu 8 ký tự)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </Form.Item>

            <Form.Item label="Xác nhận mật khẩu mới">
              <Input.Password
                size="large"
                prefix={<LockOutlined />}
                placeholder="Nhập lại mật khẩu mới"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </Form.Item>

            <Button
              type="primary"
              block
              size="large"
              loading={loading}
              htmlType="submit"
              className={styles.button}
              style={{ marginBottom: 8 }}
            >
              Đặt lại mật khẩu
            </Button>

            <Button
              block
              size="large"
              onClick={() => setIsSent(false)}
            >
              Quay lại nhập Email
            </Button>
          </Form>
        )}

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