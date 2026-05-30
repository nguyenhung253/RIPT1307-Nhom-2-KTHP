import { history } from '@umijs/max';
import { Button, Card, Form, Input, Select, Typography, message } from 'antd';
import React from 'react';

const { Title, Text } = Typography;
const { TextArea } = Input;

type CreatePostForm = {
    title: string;
    content: string;
    tags: string[];
};

type CommentItem = {
    id: number;
    content: string;
    author: string;
    createdAt: string;
};

type Post = {
    id: number;
    title: string;
    content: string;
    tags: string[];
    voteCount: number;
    answerCount: number;
    commentCount: number;
    comments: CommentItem[];
    createdAt: string;
};

const CreatePost: React.FC = () => {
    const onFinish = (values: CreatePostForm) => {
        const oldPostsText = localStorage.getItem('qstack_posts');

        const oldPosts: Post[] = oldPostsText ? JSON.parse(oldPostsText) : [];

        const newPost: Post = {
            id: Date.now(),
            title: values.title,
            content: values.content,
            tags: values.tags,
            voteCount: 0,
            answerCount: 0,
            commentCount: 0,
            comments: [],
            createdAt: new Date().toISOString(),
        };

        const newPosts = [newPost, ...oldPosts];

        localStorage.setItem('qstack_posts', JSON.stringify(newPosts));

        message.success('Đăng bài viết thành công');

        history.push('/home');
    };

    return (
        <div style={{ maxWidth: 900, margin: '32px auto', padding: '0 16px' }}>
            <Card>
                <Title level={2}>Tạo bài viết mới</Title>

                <Text type="secondary">
                    Nhập tiêu đề, nội dung và tag cho bài viết của bạn.
                </Text>

                <Form layout="vertical" onFinish={onFinish} style={{ marginTop: 24 }}>
                    <Form.Item
                        label="Tiêu đề bài viết"
                        name="title"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập tiêu đề bài viết',
                            },
                        ]}
                    >
                        <Input placeholder="Ví dụ: Lỗi React không hiển thị dữ liệu" />
                    </Form.Item>

                    <Form.Item
                        label="Nội dung bài viết"
                        name="content"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập nội dung bài viết',
                            },
                        ]}
                    >
                        <TextArea
                            rows={8}
                            placeholder="Mô tả chi tiết vấn đề bạn đang gặp..."
                        />
                    </Form.Item>

                    <Form.Item
                        label="Tags"
                        name="tags"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập ít nhất một tag',
                            },
                        ]}
                    >
                        <Select
                            mode="tags"
                            placeholder="Ví dụ: ReactJS, TypeScript, Database"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit">
                            Đăng bài
                        </Button>

                        <Button
                            style={{ marginLeft: 12 }}
                            onClick={() => history.push('/home')}
                        >
                            Hủy
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default CreatePost;