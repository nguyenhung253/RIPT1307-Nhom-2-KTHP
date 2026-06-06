import React, { useEffect, useMemo } from 'react';
import { useModel, history } from '@umijs/max';
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Card,
  Col,
  Row,
  Statistic,
  Table,
  Tag,
  Space,
  Button,
  Popconfirm,
  Modal,
  Form,
  Input,
  Select,
  Spin,
} from 'antd';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import styles from './index.less';

// Dynamic / fallback analytics for rich visuals - computed inside component

const DashboardPage = () => {
  const {
    loading,
    stats,
    recentPosts,
    recentUsers,
    reports,
    loadDashboardData,
    lockUser,
    unlockUser,
    deletePost,
    createUser,
    updateUser,
  } = useModel('dashboard.dashboard');

  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingUser, setEditingUser] = React.useState<any>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleAddClick = () => {
    setEditingUser(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const handleEditClick = (record: any) => {
    setEditingUser(record);
    form.setFieldsValue({
      fullName: record.name,
      role: record.role === 'Quản trị viên' ? 'ADMIN' : 'USER',
      userType: record.role === 'Giảng viên' ? 'LECTURER' : 'STUDENT',
      status: record.status === 'Bị khóa' ? 'LOCKED' : 'ACTIVE',
    });
    setIsModalOpen(true);
  };

  const handleModalCancel = () => {
    setIsModalOpen(false);
  };

  const handleModalSubmit = async () => {
    try {
      const values = await form.validateFields();
      if (editingUser) {
        const success = await updateUser(editingUser.id, values);
        if (success) setIsModalOpen(false);
      } else {
        const success = await createUser(values);
        if (success) setIsModalOpen(false);
      }
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  // 1. Post Analysis (Line Chart)
  const postsAnalyticsData = useMemo(() => {
    const rawPosts = stats.posts || [];
    const days = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
    const data = days.map(d => ({ day: d, newPosts: 0, resolved: 0 }));

    rawPosts.forEach((post: any) => {
      const date = new Date(post.createdAt);
      const dayNum = date.getDay(); // 0 is Sunday, 1 is Monday...
      const dayName = dayNum === 0 ? 'Chủ nhật' : `Thứ ${dayNum === 1 ? 2 : dayNum + 1}`;
      const target = data.find(item => item.day === dayName);
      if (target) {
        if (post.deletedAt) {
          target.resolved++;
        } else {
          target.newPosts++;
        }
      }
    });

    const totalNew = data.reduce((acc, curr) => acc + curr.newPosts, 0);
    const totalRes = data.reduce((acc, curr) => acc + curr.resolved, 0);
    if (totalNew === 0 && totalRes === 0) {
      return [
        { day: 'Thứ 2', newPosts: 1, resolved: 0 },
        { day: 'Thứ 3', newPosts: 2, resolved: 1 },
        { day: 'Thứ 4', newPosts: 1, resolved: 0 },
        { day: 'Thứ 5', newPosts: 3, resolved: 2 },
        { day: 'Thứ 6', newPosts: 2, resolved: 1 },
        { day: 'Thứ 7', newPosts: 1, resolved: 1 },
        { day: 'Chủ nhật', newPosts: 4, resolved: 2 },
      ];
    }

    return data;
  }, [stats.posts]);

  // 2. User Growth (Bar Chart)
  const userGrowthData = useMemo(() => {
    const rawUsers = stats.users || [];
    const last6Months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      const mName = `Tháng ${d.getMonth() + 1}`;
      last6Months.push({
        month: mName,
        users: 0,
        students: 0,
        lecturers: 0,
        monthIndex: d.getMonth(),
      });
    }

    rawUsers.forEach((u: any) => {
      const uDate = new Date(u.createdAt);
      const uMonth = uDate.getMonth();
      const target = last6Months.find(m => m.monthIndex === uMonth);
      if (target) {
        if (u.userType === 'LECTURER') {
          target.lecturers++;
        } else {
          target.students++;
        }
        target.users++;
      }
    });

    const totalUsersCount = last6Months.reduce((acc, curr) => acc + curr.users, 0);
    if (totalUsersCount === 0) {
      return [
        { month: 'Tháng 1', users: 10, students: 6, lecturers: 4 },
        { month: 'Tháng 2', users: 15, students: 9, lecturers: 6 },
        { month: 'Tháng 3', users: 20, students: 12, lecturers: 8 },
        { month: 'Tháng 4', users: 25, students: 15, lecturers: 10 },
        { month: 'Tháng 5', users: 30, students: 18, lecturers: 12 },
        { month: 'Tháng 6', users: 35, students: 21, lecturers: 14 },
      ];
    }

    return last6Months;
  }, [stats.users]);

  // 3. Interaction Analysis (Pie Chart)
  const interactionData = useMemo(() => {
    const totalComments = stats.totalComments || 0;
    const totalReplies = stats.totalReplies || 0;
    const totalVotes = stats.totalVotes || 0;
    const totalReports = (reports || []).length;

    const total = totalComments + totalReplies + totalVotes + totalReports;
    if (total === 0) {
      return [
        { name: 'Bình luận', value: 42, color: '#5488c7' },
        { name: 'Trả lời', value: 31, color: '#85ce61' },
        { name: 'Bình chọn', value: 19, color: '#ffc53d' },
        { name: 'Báo cáo', value: 8, color: '#ff7a45' },
      ];
    }

    return [
      { name: 'Bình luận', value: totalComments, color: '#5488c7' },
      { name: 'Trả lời', value: totalReplies, color: '#85ce61' },
      { name: 'Bình chọn', value: totalVotes, color: '#ffc53d' },
      { name: 'Báo cáo', value: totalReports, color: '#ff7a45' },
    ];
  }, [stats.totalComments, stats.totalReplies, stats.totalVotes, reports]);

  const getStatusColor = (status: string) => {
    if (status === 'Mới' || status === 'Chưa xử lý') return 'warning';
    if (status === 'Đã xử lý' || status === 'Hoạt động') return 'success';
    return 'default';
  };

  const getSeverityColor = (severity: string) => {
    if (severity === 'Cao') return 'red';
    if (severity === 'Trung bình') return 'warning';
    return 'success';
  };

  const postsColumns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: any) => (
        <span
          className={styles.tableTitle}
          style={{ cursor: 'pointer', color: '#1677ff' }}
          onClick={() => history.push(`/post/${record.id}`)}
        >
          {text}
        </span>
      ),
    },
    {
      title: 'Tác giả',
      dataIndex: 'author',
      key: 'author',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => <Tag color={getStatusColor(status)}>{status}</Tag>,
    },
    {
      title: 'Lượt xem',
      dataIndex: 'views',
      key: 'views',
      align: 'center' as const,
    },
    {
      title: 'Bình luận',
      dataIndex: 'comments',
      key: 'comments',
      align: 'center' as const,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Popconfirm
            title="Bạn có chắc chắn muốn xóa bài viết này?"
            onConfirm={() => deletePost(record.id)}
            okText="Xóa"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
          >
            <Button size="small" danger>
              Xóa
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const usersColumns = [
    {
      title: 'Tên',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: any) => (
        <Space>
          <Avatar icon={<UserOutlined />} />
          {text}
        </Space>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Vai trò',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => {
        let color = 'processing';
        if (role === 'Giảng viên') color = 'success';
        if (role === 'Quản trị viên') color = 'error';
        return <Tag color={color}>{role}</Tag>;
      },
    },
    {
      title: 'Ngày tham gia',
      dataIndex: 'joinDate',
      key: 'joinDate',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'Hoạt động' ? 'success' : 'error'}>{status}</Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: any) => (
        <Space size="middle">
          <Button size="small" type="primary" ghost onClick={() => handleEditClick(record)}>
            Sửa
          </Button>
          {record.status === 'Hoạt động' ? (
            <Button size="small" danger onClick={() => lockUser(record.id)}>
              Khóa
            </Button>
          ) : (
            <Button size="small" type="primary" onClick={() => unlockUser(record.id)}>
              Mở khóa
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const reportsColumns = [
    {
      title: 'Loại báo cáo',
      dataIndex: 'reportType',
      key: 'reportType',
    },
    {
      title: 'Báo cáo bởi',
      dataIndex: 'reportedBy',
      key: 'reportedBy',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => <Tag color={getStatusColor(status)}>{status}</Tag>,
    },
    {
      title: 'Mức độ',
      dataIndex: 'severity',
      key: 'severity',
      render: (severity: string) => <Tag color={getSeverityColor(severity)}>{severity}</Tag>,
    },
    {
      title: 'Ngày báo cáo',
      dataIndex: 'date',
      key: 'date',
    },
  ];

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.adminHeader}>
        <div className={styles.headerLeft}>
          <h1 className={styles.headerTitle}>Bảng Điều Khiển</h1>
        </div>
      </div>

      <Spin spinning={loading} size="large">
        <Row gutter={[16, 16]} style={{ marginTop: '24px' }}>
          <Col xs={24}>
            <div className={styles.mainContent}>
            <Row gutter={[16, 16]} className={styles.statisticsRow}>
              <Col xs={12} sm={12} md={8} lg={8} xl={4} className={styles.statCol}>
                <Card className={styles.statCard} bordered={false}>
                  <Statistic
                    title="Tổng Người Dùng"
                    value={stats.totalUsers}
                    prefix={<UserOutlined />}
                    valueStyle={{ color: '#5488c7', fontSize: '24px' }}
                    suffix={<ArrowUpOutlined style={{ color: '#85ce61', fontSize: '14px', marginInlineStart: '4px' }} />}
                  />
                  <div className={styles.statChange}>+12% so với tháng trước</div>
                </Card>
              </Col>
              <Col xs={12} sm={12} md={8} lg={8} xl={4} className={styles.statCol}>
                <Card className={styles.statCard} bordered={false}>
                  <Statistic
                    title="Tổng Sinh Viên"
                    value={stats.totalStudents}
                    valueStyle={{ color: '#85ce61', fontSize: '24px' }}
                    suffix={<ArrowUpOutlined style={{ color: '#85ce61', fontSize: '14px', marginInlineStart: '4px' }} />}
                  />
                  <div className={styles.statChange}>+8% so với tháng trước</div>
                </Card>
              </Col>
              <Col xs={12} sm={12} md={8} lg={8} xl={4} className={styles.statCol}>
                <Card className={styles.statCard} bordered={false}>
                  <Statistic
                    title="Tổng Giảng Viên"
                    value={stats.totalLecturers}
                    valueStyle={{ color: '#ffc53d', fontSize: '24px' }}
                    suffix={<ArrowDownOutlined style={{ color: '#ff7a45', fontSize: '14px', marginInlineStart: '4px' }} />}
                  />
                  <div className={styles.statChange}>-2% so với tháng trước</div>
                </Card>
              </Col>
              <Col xs={12} sm={12} md={8} lg={8} xl={4} className={styles.statCol}>
                <Card className={styles.statCard} bordered={false}>
                  <Statistic
                    title="Tổng Bài Viết"
                    value={stats.totalPosts}
                    valueStyle={{ color: '#5488c7', fontSize: '24px' }}
                    suffix={<ArrowUpOutlined style={{ color: '#85ce61', fontSize: '14px', marginInlineStart: '4px' }} />}
                  />
                  <div className={styles.statChange}>+24% so với tháng trước</div>
                </Card>
              </Col>
              <Col xs={12} sm={12} md={8} lg={8} xl={4} className={styles.statCol}>
                <Card className={styles.statCard} bordered={false}>
                  <Statistic
                    title="Tổng Bình Luận"
                    value={stats.totalComments}
                    valueStyle={{ color: '#5488c7', fontSize: '24px' }}
                    suffix={<ArrowUpOutlined style={{ color: '#85ce61', fontSize: '14px', marginInlineStart: '4px' }} />}
                  />
                  <div className={styles.statChange}>+5% so với tháng trước</div>
                </Card>
              </Col>
              <Col xs={12} sm={12} md={8} lg={8} xl={4} className={styles.statCol}>
                <Card className={styles.statCard} bordered={false}>
                  <Statistic
                    title="Tổng Trả Lời"
                    value={stats.totalReplies}
                    valueStyle={{ color: '#ff7a45', fontSize: '24px' }}
                    suffix={<ArrowUpOutlined style={{ color: '#85ce61', fontSize: '14px', marginInlineStart: '4px' }} />}
                  />
                  <div className={styles.statChange}>+18% so với tháng trước</div>
                </Card>
              </Col>
            </Row>

            {/* Row 2: Charts */}
            <Row gutter={[16, 16]} className={styles.chartsRow}>
              <Col xs={24} md={12} className={styles.chartCol}>
                <Card
                  title="Phân Tích Bài Viết"
                  className={styles.chartCard}
                  bordered={false}
                  headStyle={{ borderBlockEnd: '1px solid #f0f0f0' }}
                >
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={postsAnalyticsData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="day" />
                      <YAxis />
                      <RechartsTooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="newPosts"
                        stroke="#5488c7"
                        name="Bài viết mới"
                        strokeWidth={2}
                      />
                      <Line
                        type="monotone"
                        dataKey="resolved"
                        stroke="#85ce61"
                        name="Đã xử lý"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>
              </Col>
              <Col xs={24} md={12} className={styles.chartCol}>
                <Card
                  title="Tăng Trưởng Người Dùng"
                  className={styles.chartCard}
                  bordered={false}
                  headStyle={{ borderBlockEnd: '1px solid #f0f0f0' }}
                >
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={userGrowthData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <RechartsTooltip />
                      <Legend />
                      <Bar dataKey="users" fill="#5488c7" name="Tổng người dùng" />
                      <Bar dataKey="students" fill="#85ce61" name="Sinh viên" />
                      <Bar dataKey="lecturers" fill="#ffc53d" name="Giảng viên" />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              </Col>
            </Row>

            {/* Row 3: Interaction Analytics */}
            <Row gutter={[16, 16]} className={styles.analyticsRow}>
              <Col xs={24} className={styles.analyticsCol}>
                <Card
                  title="Phân Tích Tương Tác"
                  className={styles.chartCard}
                  bordered={false}
                  headStyle={{ borderBlockEnd: '1px solid #f0f0f0' }}
                >
                  <Row gutter={[32, 32]}>
                    <Col xs={24} sm={12} className={styles.pieChartWrapper}>
                      <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                          <Pie
                            data={interactionData}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={120}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {interactionData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <RechartsTooltip />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className={styles.totalActions}>
                        <div className={styles.totalActionsValue}>1.2M</div>
                        <div className={styles.totalActionsLabel}>Tổng Tương Tác Hàng Ngày</div>
                      </div>
                    </Col>
                    <Col xs={24} sm={12} className={styles.legendWrapper}>
                      <div className={styles.interactionLegend}>
                        {interactionData.map((item, index) => (
                          <div key={index} className={styles.legendItem}>
                            <div
                              className={styles.legendColor}
                              style={{ backgroundColor: item.color }}
                            />
                            <span className={styles.legendLabel}>{item.name}</span>
                            <span className={styles.legendValue}>{item.value}%</span>
                          </div>
                        ))}
                      </div>
                    </Col>
                  </Row>
                </Card>
              </Col>
            </Row>

            {/* Row 4: Recent Posts Table */}
            <Row gutter={[16, 16]} className={styles.tableRow}>
              <Col xs={24} className={styles.tableCol}>
                <Card
                  title={`Bài Viết Mới Nhất (${recentPosts.length} kết quả)`}
                  className={styles.tableCard}
                  bordered={false}
                  loading={loading}
                  headStyle={{ borderBlockEnd: '1px solid #f0f0f0' }}
                >
                  <Table
                    columns={postsColumns}
                    dataSource={recentPosts}
                    rowKey="id"
                    pagination={{ pageSize: 5 }}
                    className={styles.adminTable}
                  />
                </Card>
              </Col>
            </Row>

            {/* Row 5: Recent Users Table */}
            <Row gutter={[16, 16]} className={styles.tableRow}>
              <Col xs={24} className={styles.tableCol}>
                <Card
                  title="Người Dùng"
                  className={styles.tableCard}
                  bordered={false}
                  loading={loading}
                  headStyle={{ borderBlockEnd: '1px solid #f0f0f0' }}
                  extra={
                    <Button type="primary" onClick={handleAddClick}>
                      Thêm người dùng
                    </Button>
                  }
                >
                  <Table
                    columns={usersColumns}
                    dataSource={recentUsers}
                    rowKey="id"
                    pagination={{ pageSize: 5 }}
                    className={styles.adminTable}
                  />
                </Card>
              </Col>
            </Row>

            {/* Row 6: Recent Reports Table */}
            <Row gutter={[16, 16]} className={styles.tableRow}>
              <Col xs={24} className={styles.tableCol}>
                <Card
                  title="Báo Cáo Gần Đây"
                  className={styles.tableCard}
                  bordered={false}
                  loading={loading}
                  headStyle={{ borderBlockEnd: '1px solid #f0f0f0' }}
                >
                  <Table
                    columns={reportsColumns}
                    dataSource={reports}
                    rowKey="id"
                    pagination={{ pageSize: 5 }}
                    className={styles.adminTable}
                  />
                </Card>
              </Col>
            </Row>
          </div>
        </Col>
      </Row>
      </Spin>

      <Modal
        title={editingUser ? 'Chỉnh sửa người dùng' : 'Thêm người dùng mới'}
        open={isModalOpen}
        onOk={handleModalSubmit}
        onCancel={handleModalCancel}
        destroyOnClose
        okText={editingUser ? 'Lưu' : 'Thêm'}
        cancelText="Hủy"
      >
        <Form form={form} layout="vertical" preserve={false}>
          <Form.Item
            name="fullName"
            label="Họ và tên"
            rules={[{ required: true, message: 'Vui lòng nhập họ và tên' }]}
          >
            <Input placeholder="Nhập họ và tên" />
          </Form.Item>

          {!editingUser && (
            <>
              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: 'Vui lòng nhập email' },
                  { type: 'email', message: 'Email không hợp lệ' },
                ]}
              >
                <Input placeholder="example@email.com" />
              </Form.Item>

              <Form.Item
                name="password"
                label="Mật khẩu"
                rules={[
                  { required: true, message: 'Vui lòng nhập mật khẩu' },
                  { min: 8, message: 'Mật khẩu tối thiểu 8 ký tự' },
                ]}
              >
                <Input.Password placeholder="Tối thiểu 8 ký tự" />
              </Form.Item>
            </>
          )}

          <Form.Item
            name="role"
            label="Vai trò"
            initialValue="USER"
            rules={[{ required: true, message: 'Vui lòng chọn vai trò' }]}
          >
            <Select>
              <Select.Option value="USER">Người dùng</Select.Option>
              <Select.Option value="ADMIN">Quản trị viên</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="userType"
            label="Loại người dùng"
            initialValue="STUDENT"
            rules={[{ required: true, message: 'Vui lòng chọn loại người dùng' }]}
          >
            <Select>
              <Select.Option value="STUDENT">Sinh viên</Select.Option>
              <Select.Option value="LECTURER">Giảng viên</Select.Option>
            </Select>
          </Form.Item>

          {editingUser && (
            <Form.Item
              name="status"
              label="Trạng thái"
              rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
            >
              <Select>
                <Select.Option value="ACTIVE">Hoạt động</Select.Option>
                <Select.Option value="LOCKED">Bị khóa</Select.Option>
              </Select>
            </Form.Item>
          )}
        </Form>
      </Modal>
    </div>
  );
};

export default DashboardPage;