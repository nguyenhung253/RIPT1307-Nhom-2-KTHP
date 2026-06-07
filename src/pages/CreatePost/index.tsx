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
import { history, useModel } from '@umijs/max';
import type { CreatePostForm } from '@/services/post';
import { Button, Form, Input, Select, message } from 'antd';
import React, { useRef, useState, useEffect } from 'react';
import type { TextAreaRef } from 'antd/es/input/TextArea';
import { getTagsApi } from '@/services/tag';

const CreatePost: React.FC = () => {
    const [form] = Form.useForm<CreatePostForm>();
    const { addPost } = useModel('post.post');
    const [isPreview, setIsPreview] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isSplitPreview, setIsSplitPreview] = useState(false);
    const [previewContent, setPreviewContent] = useState('');
    const [tagOptions, setTagOptions] = useState<{ label: string; value: string }[]>([]);
    const contentValue = Form.useWatch('content', form) || '';
    const contentRef = useRef<TextAreaRef>(null);

    useEffect(() => {
        getTagsApi()
            .then((tags) => {
                setTagOptions(tags.map((t) => ({ label: t.name, value: t.id })));
            })
            .catch((err) => {
                console.error('Failed to load tags:', err);
            });
    }, []);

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
        let headingCount = 0;
        return text
            // 1. Fenced Code Blocks (```lang ... ```)
            .replace(/```(\w*)\r?\n([\s\S]*?)\r?\n```/g, (match, lang, code) => {
                const safeCode = code
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/\n/g, '__QSTACK_NL__')
                    .replace(/\r/g, '');
                return `<pre style="background: #f6f8fa; padding: 16px; border-radius: 6px; overflow-x: auto; font-family: SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace; font-size: 14px; line-height: 1.6; border: 1px solid #e1e4e8; margin: 16px 0; position: relative; max-width: 100%;"><button onclick="navigator.clipboard.writeText(this.parentElement.querySelector('code').innerText); this.innerText='Copied!'; setTimeout(() => this.innerText='Copy', 2000)" style="position: absolute; right: 8px; top: 8px; background: rgba(255,255,255,0.85); border: 1px solid #d1d5db; border-radius: 6px; padding: 4px 8px; cursor: pointer; font-size: 12px; font-family: sans-serif; transition: all 0.2s;" onmouseover="this.style.background='#fff'; this.style.borderColor='#9ca3af'" onmouseout="this.style.background='rgba(255,255,255,0.85)'; this.style.borderColor='#d1d5db'">Copy</button><code class="language-${lang}" style="background: none; padding: 0; border-radius: 0; white-space: pre;">${safeCode}</code></pre>`;
            })
            // 2. Images
            .replace(
                /!\[(.*?)\]\((.*?)\)/g,
                '<img src="$2" alt="$1" style="max-width: 100%; border-radius: 6px;" />',
            )
            // 3. Links
            .replace(
                /\[(.*?)\]\((.*?)\)/g,
                '<a href="$2" target="_blank" rel="noreferrer">$1</a>',
            )
            // 4. Headings
            .replace(/^(#{1,3})\s(.*)$/gm, (match, hashes, title) => {
                headingCount++;
                const id = `toc-heading-${headingCount}`;
                const level = hashes.length;
                if (level === 3) {
                    return `<h3 id="${id}" style="font-size: 20px; margin: 16px 0 8px; font-weight: 600;">${title}</h3>`;
                } else if (level === 2) {
                    return `<h2 id="${id}" style="font-size: 24px; margin: 18px 0 10px; font-weight: 600; border-bottom: 1px solid #eee; padding-bottom: 5px;">${title}</h2>`;
                } else {
                    return `<h1 id="${id}" style="font-size: 28px; margin: 20px 0 12px; font-weight: 700;">${title}</h1>`;
                }
            })
            // 5. Blockquotes
            .replace(
                /^> (.*)$/gm,
                '<blockquote style="border-left: 4px solid #1677ff; padding: 8px 16px; background: #f0f7ff; color: #4b5563; margin: 12px 0; border-radius: 0 6px 6px 0;">$1</blockquote>',
            )
            // 6. Lists
            .replace(/^- (.*)$/gm, '<div style="margin-left: 20px; margin-bottom: 4px;">• $1</div>')
            .replace(/^1\. (.*)$/gm, '<div style="margin-left: 20px; margin-bottom: 4px;">1. $1</div>')
            // 7. Bold, Italic, Strikethrough
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/~~(.*?)~~/g, '<del>$1</del>')
            // 8. Backtick parser (handles both multi-line single backticks and inline backticks)
            .replace(/`([\s\S]*?)`/g, (match, content) => {
                if (content.includes('\n')) {
                    const safeCode = content
                        .replace(/&/g, '&amp;')
                        .replace(/</g, '&lt;')
                        .replace(/>/g, '&gt;')
                        .replace(/\n/g, '__QSTACK_NL__')
                        .replace(/\r/g, '');
                    return `<pre style="background: #f6f8fa; padding: 16px; border-radius: 6px; overflow-x: auto; font-family: SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace; font-size: 14px; line-height: 1.6; border: 1px solid #e1e4e8; margin: 16px 0; position: relative; max-width: 100%;"><button onclick="navigator.clipboard.writeText(this.parentElement.querySelector('code').innerText); this.innerText='Copied!'; setTimeout(() => this.innerText='Copy', 2000)" style="position: absolute; right: 8px; top: 8px; background: rgba(255,255,255,0.85); border: 1px solid #d1d5db; border-radius: 6px; padding: 4px 8px; cursor: pointer; font-size: 12px; font-family: sans-serif; transition: all 0.2s;" onmouseover="this.style.background='#fff'; this.style.borderColor='#9ca3af'" onmouseout="this.style.background='rgba(255,255,255,0.85)'; this.style.borderColor='#d1d5db'">Copy</button><code style="background: none; padding: 0; border-radius: 0; white-space: pre;">${safeCode}</code></pre>`;
                } else {
                    return `<code style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 13px; color: #0f172a; border: 1px solid #e2e8f0;">${content}</code>`;
                }
            })
            // 9. Newlines to <br />
            .replace(/\n/g, '<br />')
            // 10. Restore Fenced Code Block Newlines
            .replace(/__QSTACK_NL__/g, '\n');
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
    const onFinish = async (values: CreatePostForm) => {
        const token = localStorage.getItem('token');

        if (!token) {
            message.warning('Vui lòng đăng nhập để tạo bài viết');
            return;
        }

        const res = await addPost(values);
        if (res) {
            message.success('Đăng bài viết thành công');
            history.push('/home');
        } else {
            message.error('Đăng bài viết thất bại');
        }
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
                borderRadius: '8px',
                padding: isFullscreen ? '24px' : '32px',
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
                        {
                            min: 10,
                            message: 'Tiêu đề bài viết phải từ 10 ký tự trở lên',
                        },
                        {
                            max: 200,
                            message: 'Tiêu đề tối đa 200 ký tự',
                        },
                    ]}
                    style={{ marginBottom: 20 }}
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
                            borderRadius: '6px',
                        }}
                    />
                </Form.Item>

                <div
                    style={{
                        display: 'flex',
                        gap: 16,
                        marginBottom: 20,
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
                            mode="multiple"
                            size="large"
                            placeholder="Gắn thẻ bài viết của bạn. Tối đa 5 thẻ. Ít nhất 1 thẻ."
                            style={{ width: '100%', borderRadius: '6px' }}
                            options={tagOptions}
                        />
                    </Form.Item>

                    <Button
                        htmlType="button"
                        size="large"
                        style={{ borderRadius: '6px' }}
                        onClick={() => history.push('/home')}
                    >
                        Hủy
                    </Button>

                    <Button
                        type="primary"
                        size="large"
                        style={{ borderRadius: '6px' }}
                        htmlType="submit"
                    >
                        Xuất bản bài viết
                    </Button>
                </div>

                <div
                    style={{
                        background: '#fff',
                        border: '1px solid #d9d9d9',
                        borderRadius: '6px',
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

                    <div
                        style={{
                            display: isPreview ? 'none' : 'flex',
                            minHeight: 520,
                        }}
                    >
                        <div
                            style={{
                                width: isSplitPreview ? '50%' : '100%',
                                borderRight: isSplitPreview ? '1px solid #e5e5e5' : undefined,
                            }}
                        >
                            <Form.Item
                                name="content"
                                rules={[
                                    {
                                        required: true,
                                        message: 'Vui lòng nhập nội dung bài viết',
                                    },
                                    {
                                        min: 20,
                                        message: 'Nội dung chi tiết phải từ 20 ký tự trở lên',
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

                        {isSplitPreview && (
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
                        )}
                    </div>

                    {isPreview && (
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
                    )}
                </div>
            </Form>
        </div>
    );
};

export default CreatePost;