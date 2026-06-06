import React, { useState } from 'react';
import { useModel } from '@umijs/max';
import {
  Avatar,
  Button,
  Card,
  Col,
  Divider,
  Row,
  Space,
  Tag,
  Typography,
  Modal,
  Form,
  Input,
} from 'antd';
import styles from './index.less';

const { Title, Text, Paragraph } = Typography;

export default function ProfilePage() {
  const { user, updateProfile, changePassword, verifyEmail, resendVerification, loading } = useModel('auth.auth');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);

  const [profileForm] = Form.useForm();
  const [passwordForm] = Form.useForm();
  const [verifyForm] = Form.useForm();

  if (!user) {
    return (
      <div className={styles.container}>
        <Card style={{ textAlign: 'center', padding: '40px 0' }}>
          <Title level={4}>Vui lòng đăng nhập để xem thông tin hồ sơ của bạn</Title>
        </Card>
      </div>
    );
  }

  const handleUpdateProfile = async (values: { fullName: string; avatarUrl?: string }) => {
    const success = await updateProfile(values);
    if (success) {
      setIsProfileModalOpen(false);
    }
  };

  const handleChangePassword = async (values: { currentPassword?: string; newPassword?: string }) => {
    const success = await changePassword(values);
    if (success) {
      setIsPasswordModalOpen(false);
      passwordForm.resetFields();
    }
  };

  const handleVerifyEmail = async (values: { otp: string }) => {
    const success = await verifyEmail(values.otp);
    if (success) {
      setIsVerifyModalOpen(false);
      verifyForm.resetFields();
    }
  };

  const handleResendVerification = async () => {
    if (user.email) {
      await resendVerification(user.email);
    }
  };

  const getRoleLabel = (role: string) => {
    if (role === 'ADMIN') return 'Quản trị viên';
    return 'Người dùng';
  };

  return (
    <div className={styles.container}>
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={8}>
          <Card className={styles.profileCard}>
            <div className={styles.profileTop}>
              {user.avatarUrl ? (
                <Avatar size={100} src={user.avatarUrl} />
              ) : (
                <Avatar size={100} style={{ backgroundColor: '#1677ff', fontSize: 32 }}>
                  {user.fullName?.charAt(0).toUpperCase() || 'U'}
                </Avatar>
              )}

              <Title level={3} className={styles.name}>
                {user.fullName || 'Người dùng QStack'}
              </Title>

              <Text className={styles.username}>
                @{user.email?.split('@')[0] || 'username'}
              </Text>
            </div>

            <Divider />

            <div className={styles.infoItem}>
              <span>Email</span>
              <Text>{user.email}</Text>
            </div>

            <div className={styles.infoItem}>
              <span>Vai trò</span>
              <Tag color={user.role === 'ADMIN' ? 'red' : 'blue'}>
                {getRoleLabel(user.role)}
              </Tag>
            </div>

            <div className={styles.infoItem}>
              <span>Xác thực</span>
              {user.emailVerified || user.emailVerifiedAt ? (
                <Tag color="success">Đã xác thực</Tag>
              ) : (
                <Tag color="warning">Chưa xác thực</Tag>
              )}
            </div>

            <div className={styles.infoItem}>
              <span>Ngày tham gia</span>
              <Text>
                {user.createdAt ? new Date(user.createdAt).toLocaleDateString('vi-VN') : 'Mới tham gia'}
              </Text>
            </div>

            <Space direction="vertical" style={{ width: '100%', marginTop: 24 }}>
              <Button
                type="primary"
                block
                className={styles.editButton}
                onClick={() => {
                  profileForm.setFieldsValue({
                    fullName: user.fullName,
                    avatarUrl: user.avatarUrl,
                  });
                  setIsProfileModalOpen(true);
                }}
              >
                Chỉnh sửa hồ sơ
              </Button>
              <Button
                block
                onClick={() => setIsPasswordModalOpen(true)}
              >
                Đổi mật khẩu
              </Button>
            </Space>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card className={styles.contentCard}>
            {!(user.emailVerified || user.emailVerifiedAt) && (
              <>
                <Title level={4} style={{ color: '#faad14', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span>⚠️</span> Xác thực tài khoản
                </Title>
                <Paragraph>
                  Tài khoản của bạn chưa được xác thực email. Bạn cần xác thực email bằng mã OTP 6 chữ số để có thể đăng bài viết và tham gia đầy đủ hoạt động trên QStack.
                </Paragraph>
                <Space style={{ marginBottom: 24 }}>
                  <Button type="primary" onClick={() => setIsVerifyModalOpen(true)}>
                    Nhập mã xác thực
                  </Button>
                  <Button onClick={handleResendVerification} loading={loading}>
                    Gửi lại mã OTP
                  </Button>
                </Space>
                <Divider />
              </>
            )}

            <Title level={4}>Giới thiệu</Title>

            <Paragraph className={styles.bio}>
              Chào mừng bạn đến với trang cá nhân của bạn tại QStack. Đây là nơi bạn có thể cập nhật thông tin cá nhân và quản lý tài khoản của mình.
            </Paragraph>

            <Divider />

            <Title level={4}>Kỹ năng</Title>

            <Space wrap>
              <Tag>React</Tag>
              <Tag>TypeScript</Tag>
              <Tag>UmiJS</Tag>
              <Tag>NodeJS</Tag>
              <Tag>PostgreSQL</Tag>
            </Space>

            <Divider />

            <Title level={4}>Hoạt động gần đây</Title>

            <div className={styles.activityItem}>
              Đã tham gia diễn đàn QStack
            </div>

            <div className={styles.activityItem}>
              Đã đăng ký tài khoản thành công
            </div>
          </Card>
        </Col>
      </Row>

      {/* Edit Profile Modal */}
      <Modal
        title="Chỉnh sửa hồ sơ"
        open={isProfileModalOpen}
        onCancel={() => setIsProfileModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={profileForm}
          layout="vertical"
          onFinish={handleUpdateProfile}
        >
          <Form.Item
            name="fullName"
            label="Họ và tên"
            rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}
          >
            <Input placeholder="Nhập họ tên của bạn" />
          </Form.Item>

          <Form.Item
            name="avatarUrl"
            label="Đường dẫn ảnh đại diện (URL)"
          >
            <Input placeholder="https://example.com/avatar.png" />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsProfileModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Lưu thay đổi
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        title="Thay đổi mật khẩu"
        open={isPasswordModalOpen}
        onCancel={() => setIsPasswordModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={passwordForm}
          layout="vertical"
          onFinish={handleChangePassword}
        >
          <Form.Item
            name="currentPassword"
            label="Mật khẩu hiện tại"
            rules={[{ required: true, message: 'Vui lòng nhập mật khẩu hiện tại' }]}
          >
            <Input.Password placeholder="Nhập mật khẩu hiện tại" />
          </Form.Item>

          <Form.Item
            name="newPassword"
            label="Mật khẩu mới"
            rules={[
              { required: true, message: 'Vui lòng nhập mật khẩu mới' },
              { min: 8, message: 'Mật khẩu phải có ít nhất 8 ký tự' },
            ]}
          >
            <Input.Password placeholder="Nhập mật khẩu mới" />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsPasswordModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Đổi mật khẩu
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
      {/* Verify Email Modal */}
      <Modal
        title="Xác thực Email"
        open={isVerifyModalOpen}
        onCancel={() => setIsVerifyModalOpen(false)}
        footer={null}
        destroyOnClose
      >
        <Form
          form={verifyForm}
          layout="vertical"
          onFinish={handleVerifyEmail}
        >
          <Form.Item
            name="otp"
            label="Mã xác thực OTP (6 chữ số)"
            rules={[
              { required: true, message: 'Vui lòng nhập mã OTP' },
              { len: 6, message: 'Mã OTP phải có đúng 6 chữ số' },
            ]}
          >
            <Input placeholder="Nhập mã OTP 6 chữ số" maxLength={6} style={{ textAlign: 'center', fontSize: 20, letterSpacing: 4 }} />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
            <Space>
              <Button onClick={() => setIsVerifyModalOpen(false)}>Hủy</Button>
              <Button type="primary" htmlType="submit" loading={loading}>
                Xác thực
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}