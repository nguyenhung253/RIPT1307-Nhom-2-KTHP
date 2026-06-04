import {
    BoldOutlined,
    ItalicOutlined,
    StrikethroughOutlined,
    CodeOutlined,
    LinkOutlined,
    PictureOutlined,
    UnorderedListOutlined,
    OrderedListOutlined,
    TableOutlined,
    MinusOutlined,
    UndoOutlined,
    RedoOutlined,
    EyeOutlined,
    ColumnWidthOutlined,
    FullscreenOutlined,
    QuestionCircleOutlined,
    SmileOutlined,
    InfoCircleOutlined,
} from '@ant-design/icons';
import { history } from '@umijs/max';
import { Button, Form, Input, Select, message } from 'antd';
import React, { useRef, useState } from 'react';
import type { TextAreaRef } from 'antd/es/input/TextArea';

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
    const [form] = Form.useForm<CreatePostForm>();
    const [isPreview, setIsPreview] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isSplitPreview, setIsSplitPreview] = useState(false);
    const [previewContent, setPreviewContent] = useState('');
    const contentValue = Form.useWatch('content', form) || '';
    const contentRef = useRef<TextAreaRef>(null);

    const insertMarkdown = (
        prefix: string,
        suffix: string = '',
        placeholder: string = 'nội dung',
    ) => {
        const currentContent = form.getFieldValue('content') || '';
        const textarea = contentRef.current?.resizableTextArea?.textArea;

        if (!textarea) {
            form.setFieldsValue({
                content: `${currentContent}${prefix}${placeholder}${suffix}`,
            });
            return;
        }

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = currentContent.substring(start, end);
        const textToInsert = selectedText || placeholder;

        const newContent =
            currentContent.substring(0, start) +
            prefix +
            textToInsert +
            suffix +
            currentContent.substring(end);

        form.setFieldsValue({
            content: newContent,
        });

        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(
                start + prefix.length,
                start + prefix.length + textToInsert.length,
            );
        }, 0);
    };
    const markdownToHtml = (text: string) => {
        return text
            .replace(/^### (.*)$/gm, '<h3>$1</h3>')
            .replace(/^## (.*)$/gm, '<h2>$1</h2>')
            .replace(/^# (.*)$/gm, '<h1>$1</h1>')
            .replace(/^> (.*)$/gm, '<blockquote>$1</blockquote>')
            .replace(/^- (.*)$/gm, '<div>• $1</div>')
            .replace(/^1\. (.*)$/gm, '<div>1. $1</div>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/~~(.*?)~~/g, '<del>$1</del>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br />');
    };
    const insertLineMarkdown = (
        prefix: string,
        placeholder: string = 'nội dung',
    ) => {
        const currentContent = form.getFieldValue('content') || '';
        const textarea = contentRef.current?.resizableTextArea?.textArea;

        if (!textarea) {
            form.setFieldsValue({
                content: `${currentContent}\n${prefix}${placeholder}`,
            });
            return;
        }

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = currentContent.substring(start, end);
        const textToInsert = selectedText || placeholder;

        const needNewLine = start > 0 && currentContent[start - 1] !== '\n';

        const newContent =
            currentContent.substring(0, start) +
            (needNewLine ? '\n' : '') +
            prefix +
            textToInsert +
            currentContent.substring(end);

        form.setFieldsValue({
            content: newContent,
        });

        setTimeout(() => {
            textarea.focus();
        }, 0);
    };

    const insertTextAtCursor = (text: string) => {
        const currentContent = form.getFieldValue('content') || '';
        const textarea = contentRef.current?.resizableTextArea?.textArea;

        if (!textarea) {
            form.setFieldsValue({
                content: `${currentContent}${text}`,
            });
            return;
        }

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;

        const newContent =
            currentContent.substring(0, start) +
            text +
            currentContent.substring(end);

        form.setFieldsValue({
            content: newContent,
        });

        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + text.length, start + text.length);
        }, 0);
    };
    const ToolbarDivider = () => (
        <span
            style={{
                width: 1,
                height: 22,
                background: '#d9d9d9',
                margin: '0 6px',
                display: 'inline-block',
            }}
        />
    );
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

    const handleTogglePreview = () => {
        if (!isPreview) {
            const currentContent = form.getFieldValue('content') || '';
            setPreviewContent(currentContent);
            setIsPreview(true);
        } else {
            form.setFieldsValue({
                content: previewContent,
            });
            setIsPreview(false);
        }
    };

    return (
        <div
            style={{
                background: '#fff',
                border: '1px solid #d9d9d9',
                minHeight: 'calc(100vh - 230px)',
                position: isFullscreen ? 'fixed' : 'relative',
                top: isFullscreen ? 0 : undefined,
                left: isFullscreen ? 0 : undefined,
                right: isFullscreen ? 0 : undefined,
                bottom: isFullscreen ? 0 : undefined,
                zIndex: isFullscreen ? 9999 : undefined,
                overflow: isFullscreen ? 'auto' : undefined,
            }}
        >
            <Form form={form} layout="vertical" onFinish={onFinish}>
                <Form.Item
                    name="title"
                    rules={[
                        {
                            required: true,
                            message: 'Vui lòng nhập tiêu đề bài viết',
                        },
                    ]}
                >
                    <Input
                        placeholder="Tiêu đề"
                        bordered={false}
                        style={{
                            background: '#fff',
                            height: 48,
                            fontSize: 18,
                            padding: '0 16px',
                            border: '1px solid #e5e5e5',
                        }}
                    />
                </Form.Item>

                <div
                    style={{
                        display: 'flex',
                        gap: 16,
                        marginBottom: 24,
                    }}
                >
                    <Form.Item
                        name="tags"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập ít nhất một tag',
                            },
                        ]}
                        style={{ flex: 1, marginBottom: 0 }}
                    >
                        <Select
                            mode="tags"
                            placeholder="Gắn thẻ bài viết của bạn. Tối đa 5 thẻ. Ít nhất 1 thẻ."
                            style={{ width: '100%' }}
                        />
                    </Form.Item>

                    <Button
                        htmlType="button"
                        onClick={() => history.push('/home')}
                    >
                        Hủy
                    </Button>

                    <Button type="primary" htmlType="submit">
                        Xuất bản bài viết
                    </Button>
                </div>

                <div
                    style={{
                        background: '#fff',
                        border: '1px solid #d9d9d9',
                        minHeight: 520,
                    }}
                >
                    <div
                        style={{
                            height: 48,
                            borderBottom: '1px solid #e5e5e5',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0 12px',
                            gap: 8,
                            color: '#34495e',
                        }}
                    >
                        <Button
                            type="text"
                            htmlType="button"
                            icon={<BoldOutlined />}
                            onClick={() => insertMarkdown('**', '**', 'chữ in đậm')}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<ItalicOutlined />}
                            onClick={() => insertMarkdown('*', '*', 'chữ nghiêng')}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<StrikethroughOutlined />}
                            onClick={() => insertMarkdown('~~', '~~', 'chữ gạch ngang')}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            onClick={() => insertLineMarkdown('# ', 'Tiêu đề H1')}
                        >
                            H1
                        </Button>

                        <Button
                            type="text"
                            htmlType="button"
                            onClick={() => insertLineMarkdown('## ', 'Tiêu đề H2')}
                        >
                            H2
                        </Button>

                        <Button
                            type="text"
                            htmlType="button"
                            onClick={() => insertLineMarkdown('### ', 'Tiêu đề H3')}
                        >
                            H3
                        </Button>

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<CodeOutlined />}
                            onClick={() => insertMarkdown('`', '`', 'code')}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            onClick={() => insertLineMarkdown('> ', 'trích dẫn')}
                        >
                            ❝
                        </Button>

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<UnorderedListOutlined />}
                            onClick={() => insertLineMarkdown('- ', 'mục danh sách')}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<OrderedListOutlined />}
                            onClick={() => insertLineMarkdown('1. ', 'mục danh sách')}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<TableOutlined />}
                            onClick={() =>
                                insertTextAtCursor(
                                    '\n| Cột 1 | Cột 2 |\n| --- | --- |\n| Nội dung | Nội dung |\n',
                                )
                            }
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<MinusOutlined />}
                            onClick={() => insertTextAtCursor('\n---\n')}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<LinkOutlined />}
                            onClick={() => insertMarkdown('[', '](https://example.com)', 'liên kết')}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<PictureOutlined />}
                            onClick={() =>
                                insertMarkdown('![', '](https://example.com/image.png)', 'mô tả ảnh')
                            }
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            onClick={() => insertMarkdown('<sup>', '</sup>', '2')}
                        >
                            x²
                        </Button>

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<EyeOutlined />}
                            onClick={handleTogglePreview}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<ColumnWidthOutlined />}
                            onClick={() => {
                                const currentContent = form.getFieldValue('content') || '';
                                setPreviewContent(currentContent);
                                setIsPreview(false);
                                setIsSplitPreview(!isSplitPreview);
                            }}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<FullscreenOutlined />}
                            onClick={() => setIsFullscreen(!isFullscreen)}
                        />

                        <Button type="text" htmlType="button" icon={<UndoOutlined />} disabled />

                        <Button type="text" htmlType="button" icon={<RedoOutlined />} disabled />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<QuestionCircleOutlined />}
                            onClick={() =>
                                message.info('Hỗ trợ Markdown: **đậm**, *nghiêng*, # tiêu đề, - danh sách')
                            }
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<SmileOutlined />}
                            onClick={() => insertTextAtCursor('😊')}
                        />

                        <Button
                            type="text"
                            htmlType="button"
                            icon={<InfoCircleOutlined />}
                            onClick={() =>
                                message.info('Trình soạn thảo Markdown mô phỏng giao diện Viblo')
                            }
                        />
                    </div>

                    {isPreview ? (
                        <div
                            style={{
                                padding: 16,
                                fontSize: 16,
                                lineHeight: 1.8,
                                minHeight: 520,
                                background: '#fff',
                            }}
                            dangerouslySetInnerHTML={{
                                __html: markdownToHtml(previewContent),
                            }}
                        />
                    ) : isSplitPreview ? (
                        <div
                            style={{
                                display: 'flex',
                                minHeight: 520,
                            }}
                        >
                            <div
                                style={{
                                    width: '50%',
                                    borderRight: '1px solid #e5e5e5',
                                }}
                            >
                                <Form.Item
                                    name="content"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Vui lòng nhập nội dung bài viết',
                                        },
                                    ]}
                                    style={{ marginBottom: 0 }}
                                >
                                    <Input.TextArea
                                        ref={contentRef}
                                        bordered={false}
                                        rows={22}
                                        placeholder="Nhập nội dung bài viết..."
                                        onChange={(e) => setPreviewContent(e.target.value)}
                                        style={{
                                            padding: 16,
                                            fontSize: 16,
                                            lineHeight: 1.8,
                                            minHeight: 520,
                                            resize: 'none',
                                        }}
                                    />
                                </Form.Item>
                            </div>

                            <div
                                style={{
                                    width: '50%',
                                    padding: 16,
                                    fontSize: 16,
                                    lineHeight: 1.8,
                                    background: '#fff',
                                }}
                                dangerouslySetInnerHTML={{
                                    __html: markdownToHtml(contentValue),
                                }}
                            />
                        </div>
                    ) : (
                        <Form.Item
                            name="content"
                            rules={[
                                {
                                    required: true,
                                    message: 'Vui lòng nhập nội dung bài viết',
                                },
                            ]}
                            style={{ marginBottom: 0 }}
                        >
                            <Input.TextArea
                                ref={contentRef}
                                bordered={false}
                                rows={22}
                                placeholder="Nhập nội dung bài viết..."
                                style={{
                                    padding: 16,
                                    fontSize: 16,
                                    lineHeight: 1.8,
                                    minHeight: 520,
                                    resize: 'none',
                                }}
                            />
                        </Form.Item>
                    )}
                </div>
            </Form>
        </div>
    );
};

export default CreatePost;