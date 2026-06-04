import {
  AppstoreOutlined,
  InfoCircleOutlined,
  LoginOutlined,
} from '@ant-design/icons';
import { history } from '@umijs/max';
import { Badge, Button, Input, Space } from 'antd';
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
      <Input.Search
        placeholder="Tìm kiếm trên QStack..."
        style={{ width: 360, marginRight: 24 }}
        enterButton
        size="large"
      />

      <Space size="middle" align="center">
        <Button
          type="text"
          icon={<InfoCircleOutlined style={{ fontSize: 16, color: '#888' }} />}
        />

        <Space size="small" style={{ cursor: 'pointer' }}>
          <img
            src="https://flagcdn.com/w20/vn.png"
            alt="VN"
            style={{ width: 20, height: 15 }}
          />
          <span style={{ fontWeight: 600, color: '#666', fontSize: 13 }}>
            VI
          </span>
        </Space>

        <Badge count="new" size="small" offset={[-5, 5]} color="#f5222d">
          <Button
            type="text"
            icon={<AppstoreOutlined style={{ fontSize: 18, color: '#888' }} />}
          />
        </Badge>

        <Button
          type="text"
          icon={<LoginOutlined style={{ color: '#5488c7' }} />}
          style={{ color: '#5488c7', fontWeight: 500 }}
          onClick={() => history.push('/login')}
        >
          Đăng nhập / Đăng ký
        </Button>
      </Space>
    </div>
  );
};

export default Navbar;
