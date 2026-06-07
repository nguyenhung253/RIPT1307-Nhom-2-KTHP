import React, { useEffect } from 'react';
import { Modal, Form, Input, Select } from 'antd';
import { useModel } from '@umijs/max';

interface EditPostModalProps {
  open: boolean;
  onCancel: () => void;
  post: any;
  tagOptions: { label: string; value: string }[];
}

export const EditPostModal: React.FC<EditPostModalProps> = ({
  open,
  onCancel,
  post,
  tagOptions,
}) => {
  const { updatePost } = useModel('post.post');
  const [form] = Form.useForm();

  useEffect(() => {
    if (open && post) {
      form.setFieldsValue({
        title: post.title,
        content: post.content,
        tags: (post.tags || []).map((t: any) => t.id || t.tagId || t.slug),
      });
    }
  }, [open, post, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const ok = await updatePost(post.id, values.title, values.content, values.tags);
      if (ok) {
        onCancel();
      }
    } catch (err) {
      console.error('Validation failed:', err);
    }
  };

  return (
    <Modal
      title="Chỉnh sửa bài viết"
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      width={800}
      destroyOnClose
      okText="Lưu thay đổi"
      cancelText="Hủy"
    >
      <Form form={form} layout="vertical">
        <Form.Item
          name="title"
          label="Tiêu đề"
          rules={[
            { required: true, message: 'Vui lòng nhập tiêu đề' },
            { min: 10, message: 'Tiêu đề tối thiểu 10 ký tự' },
            { max: 200, message: 'Tiêu đề tối đa 200 ký tự' },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="tags"
          label="Thẻ (Tags)"
          rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 thẻ' }]}
        >
          <Select mode="multiple" options={tagOptions} placeholder="Chọn tag..." />
        </Form.Item>
        <Form.Item
          name="content"
          label="Nội dung bài viết (Markdown)"
          rules={[
            { required: true, message: 'Vui lòng nhập nội dung' },
            { min: 20, message: 'Nội dung tối thiểu 20 ký tự' },
          ]}
        >
          <Input.TextArea rows={12} placeholder="Nhập nội dung bài viết bằng Markdown..." />
        </Form.Item>
      </Form>
    </Modal>
  );
};
