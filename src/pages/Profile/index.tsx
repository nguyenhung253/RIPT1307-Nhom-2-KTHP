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
} from 'antd';

import styles from './index.less';

const { Title, Text, Paragraph } = Typography;

export default function ProfilePage() {
  return (
    <div className={styles.container}>
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={8}>
          <Card className={styles.profileCard}>
            <div className={styles.profileTop}>
              <Avatar size={100}>P</Avatar>

              <Title level={3} className={styles.name}>
                Phuong Anh
              </Title>

              <Text className={styles.username}>
                @phuonganh
              </Text>
            </div>

            <Divider />

            <div className={styles.infoItem}>
              <span>Email</span>
              <Text>example@gmail.com</Text>
            </div>

            <div className={styles.infoItem}>
              <span>Vai trò</span>
              <Tag color="blue">User</Tag>
            </div>

            <div className={styles.infoItem}>
              <span>Ngày tham gia</span>
              <Text>23/05/2026</Text>
            </div>

            <Button
              type="primary"
              block
              className={styles.editButton}
            >
              Chỉnh sửa hồ sơ
            </Button>
          </Card>
        </Col>

        <Col xs={24} lg={16}>
          <Card className={styles.contentCard}>
            <Title level={4}>Giới thiệu</Title>

            <Paragraph className={styles.bio}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed euismod, urna eu tincidunt consectetur, nisi nisl
              aliquam nunc, eget aliquam massa nisl quis neque.
            </Paragraph>

            <Divider />

            <Title level={4}>Kỹ năng</Title>

            <Space wrap>
              <Tag>React</Tag>
              <Tag>TypeScript</Tag>
              <Tag>UmiJS</Tag>
              <Tag>NodeJS</Tag>
              <Tag>MongoDB</Tag>
            </Space>

            <Divider />

            <Title level={4}>Hoạt động gần đây</Title>

            <div className={styles.activityItem}>
              Đã đăng bài viết mới về React Hooks
            </div>

            <div className={styles.activityItem}>
              Đã cập nhật hồ sơ cá nhân
            </div>

            <div className={styles.activityItem}>
              Đã trả lời một câu hỏi trong diễn đàn
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}