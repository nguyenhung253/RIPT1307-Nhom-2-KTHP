import React, { useState } from 'react';
import { Typography, Form, Input, Button, Avatar, Space, Divider } from 'antd';
import { CaretUpOutlined, CaretDownOutlined } from '@ant-design/icons';
import { useModel } from '@umijs/max';
import styles from '../index.less';

const { Title, Text, Paragraph } = Typography;

interface CommentSectionProps {
  post: any;
  user: any;
  openReportModal: (targetType: 'post' | 'comment', targetId: string | number) => void;
}

export const CommentSection: React.FC<CommentSectionProps> = ({
  post,
  user,
  openReportModal,
}) => {
  const {
    addComment,
    addReply,
    voteComment,
    voteReply,
    updateComment,
    updateReply,
  } = useModel('post.post');

  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [editingCommentId, setEditingCommentId] = useState<string | number | null>(null);
  const [editingReplyId, setEditingReplyId] = useState<string | number | null>(null);

  const [editCommentForm] = Form.useForm();
  const [editReplyForm] = Form.useForm();
  const [newCommentForm] = Form.useForm();

  const handleAddComment = (values: { comment: string }) => {
    addComment(values.comment);
    newCommentForm.resetFields();
  };

  return (
    <div className={styles.commentsSection}>
      <Title level={3} className={styles.commentsTitle}>
        Bình luận
      </Title>

      {user ? (
        <Form
          form={newCommentForm}
          layout="vertical"
          onFinish={handleAddComment}
        >
          <Form.Item
            name="comment"
            rules={[
              {
                required: true,
                message: 'Vui lòng nhập bình luận',
              },
            ]}
          >
            <Input.TextArea
              rows={3}
              placeholder="Nhập bình luận của bạn..."
            />
          </Form.Item>

          <Button type="primary" htmlType="submit">
            Gửi bình luận
          </Button>
        </Form>
      ) : (
        <div className={styles.commentForm}>
          <Text type="secondary" className={styles.loginPrompt}>
            💬 Đăng nhập để bình luận
          </Text>
        </div>
      )}

      <Divider style={{ margin: '24px 0' }} />

      {(post.comments || []).map((comment: any) => (
        <div key={comment.id} className={styles.commentItem}>
          <div className={styles.commentWrapper}>
            <Avatar
              size={40}
              src={
                typeof comment.author === 'object'
                  ? comment.author?.avatarUrl
                  : undefined
              }
              style={{
                flexShrink: 0,
                backgroundColor: '#1677ff',
              }}
            >
              {typeof comment.author === 'string'
                ? comment.author.charAt(0).toUpperCase()
                : comment.author?.fullName?.charAt(0).toUpperCase() ||
                  'M'}
            </Avatar>

            <div className={styles.commentContent}>
              <div className={styles.commentHeader}>
                <Space size={8} align="center">
                  <Text strong className={styles.commentAuthor}>
                    {typeof comment.author === 'string'
                      ? comment.author
                      : comment.author?.fullName ||
                        'Người dùng ẩn danh'}
                  </Text>
                  <Text type="secondary" className={styles.commentTime}>
                    {new Date(comment.createdAt).toLocaleDateString(
                      'vi-VN',
                    )}
                  </Text>
                </Space>
              </div>

              {editingCommentId === comment.id ? (
                <Form
                  form={editCommentForm}
                  layout="vertical"
                  onFinish={(values: { content: string }) => {
                    updateComment(comment.id, values.content).then((ok) => {
                      if (ok) setEditingCommentId(null);
                    });
                  }}
                  style={{ marginTop: 8, marginBottom: 8 }}
                >
                  <Form.Item
                    name="content"
                    rules={[{ required: true, message: 'Nội dung không được để trống' }]}
                    style={{ marginBottom: 8 }}
                  >
                    <Input.TextArea rows={2} />
                  </Form.Item>
                  <Space>
                    <Button size="small" type="primary" htmlType="submit">Lưu</Button>
                    <Button size="small" onClick={() => setEditingCommentId(null)}>Hủy</Button>
                  </Space>
                </Form>
              ) : (
                <Paragraph className={styles.commentText}>
                  {comment.content}
                </Paragraph>
              )}

              <div className={styles.commentActions}>
                <Space size={16}>
                  <Space size={4} align="center" style={{ marginRight: 8 }}>
                    <Button
                      type="text"
                      size="small"
                      style={{ padding: 4 }}
                      onClick={() => voteComment(comment.id, 1)}
                    >
                      <CaretUpOutlined style={{ fontSize: 16 }} />
                    </Button>
                    <Text strong style={{ fontSize: 14, minWidth: 16, textAlign: 'center', color: '#555' }}>
                      {comment.voteCount || 0}
                    </Text>
                    <Button
                      type="text"
                      size="small"
                      style={{ padding: 4 }}
                      onClick={() => voteComment(comment.id, -1)}
                    >
                      <CaretDownOutlined style={{ fontSize: 16 }} />
                    </Button>
                  </Space>

                  {user && (
                    <Button
                      type="text"
                      size="small"
                      className={styles.replyBtn}
                      onClick={() => {
                        if (replyingTo === comment.id) {
                          setReplyingTo(null);
                        } else {
                          setReplyingTo(comment.id);
                        }
                      }}
                    >
                      {replyingTo === comment.id ? 'Hủy' : 'Trả lời'}
                    </Button>
                  )}

                  <Button
                    type="text"
                    size="small"
                    className={styles.shareBtn}
                  >
                    Chia sẻ
                  </Button>

                  {user && (user.id === comment.author?.id || user.id === comment.authorId) && (
                    <Button
                      type="text"
                      size="small"
                      onClick={() => {
                        setEditingCommentId(comment.id);
                        editCommentForm.setFieldsValue({ content: comment.content });
                      }}
                    >
                      Sửa
                    </Button>
                  )}

                  {user && user.id !== comment.author?.id && user.id !== comment.authorId && (
                    <Button
                      type="text"
                      size="small"
                      danger
                      onClick={() => openReportModal('comment', comment.id)}
                    >
                      Báo cáo
                    </Button>
                  )}
                </Space>
              </div>

              {(comment.replies || []).map((reply: any) => (
                <div key={reply.id} className={styles.replyItem}>
                  <Avatar
                    size={32}
                    src={
                      typeof reply.author === 'object'
                        ? reply.author?.avatarUrl
                        : undefined
                    }
                    style={{
                      flexShrink: 0,
                      backgroundColor: '#52c41a',
                    }}
                  >
                    {typeof reply.author === 'string'
                      ? reply.author.charAt(0).toUpperCase()
                      : reply.author?.fullName
                          ?.charAt(0)
                          .toUpperCase() || 'R'}
                  </Avatar>

                  <div className={styles.replyContent}>
                    <div className={styles.replyHeader}>
                      <Space size={8} align="center">
                        <Text strong className={styles.replyAuthor}>
                          {typeof reply.author === 'string'
                            ? reply.author
                            : reply.author?.fullName ||
                              'Người dùng ẩn danh'}
                        </Text>
                        <Text
                          type="secondary"
                          className={styles.replyTime}
                        >
                          {new Date(reply.createdAt).toLocaleDateString(
                            'vi-VN',
                          )}
                        </Text>
                      </Space>
                    </div>

                    {editingReplyId === reply.id ? (
                      <Form
                        form={editReplyForm}
                        layout="vertical"
                        onFinish={(values: { content: string }) => {
                          updateReply(comment.id, reply.id, values.content).then((ok) => {
                            if (ok) setEditingReplyId(null);
                          });
                        }}
                        style={{ marginTop: 8, marginBottom: 8 }}
                      >
                        <Form.Item
                          name="content"
                          rules={[{ required: true, message: 'Nội dung không được để trống' }]}
                          style={{ marginBottom: 8 }}
                        >
                          <Input.TextArea rows={2} />
                        </Form.Item>
                        <Space>
                          <Button size="small" type="primary" htmlType="submit">Lưu</Button>
                          <Button size="small" onClick={() => setEditingReplyId(null)}>Hủy</Button>
                        </Space>
                      </Form>
                    ) : (
                      <Paragraph className={styles.replyText}>
                        {reply.content}
                      </Paragraph>
                    )}

                    <div className={styles.replyActions}>
                      <Space size={12}>
                        <Space size={2} align="center" style={{ marginRight: 6 }}>
                          <Button
                            type="text"
                            size="small"
                            style={{ padding: 2 }}
                            onClick={() => voteReply(comment.id, reply.id, 1)}
                          >
                            <CaretUpOutlined style={{ fontSize: 14 }} />
                          </Button>
                          <Text strong style={{ fontSize: 13, minWidth: 12, textAlign: 'center', color: '#666' }}>
                            {reply.voteCount || 0}
                          </Text>
                          <Button
                            type="text"
                            size="small"
                            style={{ padding: 2 }}
                            onClick={() => voteReply(comment.id, reply.id, -1)}
                          >
                            <CaretDownOutlined style={{ fontSize: 14 }} />
                          </Button>
                        </Space>
                        <Button
                          type="text"
                          size="small"
                          className={styles.replyBtn}
                        >
                          Trả lời
                        </Button>
                        <Button
                          type="text"
                          size="small"
                          className={styles.shareBtn}
                        >
                          Chia sẻ
                        </Button>
                        {user && (user.id === reply.author?.id || user.id === reply.authorId) && (
                          <Button
                            type="text"
                            size="small"
                            onClick={() => {
                              setEditingReplyId(reply.id);
                              editReplyForm.setFieldsValue({ content: reply.content });
                            }}
                          >
                            Sửa
                          </Button>
                        )}

                        {user && user.id !== reply.author?.id && user.id !== reply.authorId && (
                          <Button
                            type="text"
                            size="small"
                            danger
                            onClick={() => openReportModal('comment', reply.id)}
                          >
                            Báo cáo
                          </Button>
                        )}
                      </Space>
                    </div>
                  </div>
                </div>
              ))}

              {replyingTo === comment.id && user && (
                <Form
                  layout="vertical"
                  className={styles.replyForm}
                  onFinish={(values: { reply: string }) => {
                    addReply(comment.id, values.reply);
                    setReplyingTo(null);
                  }}
                >
                  <Form.Item
                    name="reply"
                    style={{ marginBottom: 8 }}
                    rules={[
                      {
                        required: true,
                        message: 'Vui lòng nhập nội dung trả lời',
                      },
                    ]}
                  >
                    <Input.TextArea
                      rows={2}
                      placeholder="Viết câu trả lời..."
                      className={styles.replyInput}
                      autoFocus
                    />
                  </Form.Item>

                  <Space>
                    <Button
                      size="small"
                      type="primary"
                      htmlType="submit"
                      className={styles.replySubmitBtn}
                    >
                      Gửi
                    </Button>
                    <Button
                      size="small"
                      onClick={() => setReplyingTo(null)}
                    >
                      Hủy
                    </Button>
                  </Space>
                </Form>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
