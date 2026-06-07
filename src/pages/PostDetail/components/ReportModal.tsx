import React from 'react';
import { Modal, Form, Select, Input } from 'antd';
import { useModel } from '@umijs/max';

interface ReportModalProps {
  open: boolean;
  onCancel: () => void;
  targetType: 'post' | 'comment';
  targetId: string | number;
}

export const ReportModal: React.FC<ReportModalProps> = ({
  open,
  onCancel,
  targetType,
  targetId,
}) => {
  const { reportItem } = useModel('post.post');
  const [form] = Form.useForm();

  const handleOk = () => {
    form.validateFields().then(async (values) => {
      const ok = await reportItem(targetType, targetId, values.reason, values.details);
      if (ok) {
        onCancel();
      }
    });
  };

  return (
    <Modal
      title={targetType === 'post' ? 'Báo cáo bài viết vi phạm' : 'Báo cáo bình luận vi phạm'}
      open={open}
      onCancel={onCancel}
      okText="Gửi báo cáo"
      cancelText="Hủy"
      onOk={handleOk}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="reason"
          label="Lý do báo cáo"
          rules={[{ required: true, message: 'Vui lòng chọn hoặc nhập lý do báo cáo' }]}
        >
          <Select placeholder="Chọn lý do vi phạm...">
            <Select.Option value="Spam hoặc quảng cáo">Spam hoặc quảng cáo phiền nhiễu</Select.Option>
            <Select.Option value="Ngôn từ kích động thù địch">Ngôn từ kích động thù địch hoặc quấy rối</Select.Option>
            <Select.Option value="Nội dung người lớn">Nội dung khiêu dâm hoặc không lành mạnh</Select.Option>
            <Select.Option value="Vi phạm bản quyền">Vi phạm bản quyền hoặc nội dung sao chép</Select.Option>
            <Select.Option value="Lý do khác">Lý do khác (Vui lòng điền chi tiết bên dưới)</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item
          name="details"
          label="Chi tiết thêm (tùy chọn)"
        >
          <Input.TextArea rows={3} placeholder="Mô tả cụ thể nội dung vi phạm..." />
        </Form.Item>
      </Form>
    </Modal>
  );
};
