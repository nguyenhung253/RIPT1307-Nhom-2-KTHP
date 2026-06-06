import React, { useEffect } from 'react';
import { useModel } from '@umijs/max';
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

// Static / fallback analytics for rich visuals
const postsAnalyticsData = [
  { day: 'Thứ 2', newPosts: 240, resolved: 100 },
  { day: 'Thứ 3', newPosts: 320, resolved: 180 },
  { day: 'Thứ 4', newPosts: 380, resolved: 250 },
  { day: 'Thứ 5', newPosts: 480, resolved: 280 },
  { day: 'Thứ 6', newPosts: 420, resolved: 300 },
  { day: 'Thứ 7', newPosts: 350, resolved: 220 },
  { day: 'Chủ nhật', newPosts: 520, resolved: 350 },
];

const userGrowthData = [
  { month: 'Tháng 1', users: 4000, students: 2400, lecturers: 2400 },
  { month: 'Tháng 2', users: 5200, students: 2800, lecturers: 2900 },
  { month: 'Tháng 3', users: 6800, students: 3200, lecturers: 3400 },
  { month: 'Tháng 4', users: 8200, students: 4000, lecturers: 4000 },
  { month: 'Tháng 5', users: 9800, students: 4800, lecturers: 4800 },
  { month: 'Tháng 6', users: 12400, students: 6000, lecturers: 5800 },
];

const interactionData = [
  { name: 'Bình luận', value: 42, color: '#5488c7' },
  { name: 'Trả lời', value: 31, color: '#85ce61' },
  { name: 'Bình chọn', value: 19, color: '#ffc53d' },
  { name: 'Báo cáo', value: 8, color: '#ff7a45' },
];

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
  } = useModel('dashboard.dashboard');

  useEffect(() => {
    loadDashboardData();
  }, []);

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
      render: (text: string) => <span className={styles.tableTitle}>{text}</span>,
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
    </div>
  );
};

export default DashboardPage;