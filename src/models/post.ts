import { useState } from 'react';
import type { CommentItem, CreatePostForm, Post, ReplyItem } from '@/types/post';
import {
    createPost,
    getPostById,
    getPosts,
    updatePost,
} from '@/services/post';

export default function usePostModel() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [currentPost, setCurrentPost] = useState<Post | null>(null);

    const syncPost = (updatedPost: Post) => {
        setCurrentPost(updatedPost);

        setPosts((prevPosts) =>
            prevPosts.map((post) => {
                if (post.id === updatedPost.id) {
                    return updatedPost;
                }

                return post;
            }),
        );

        updatePost(updatedPost);
    };

    const loadPosts = () => {
        const data = getPosts();
        setPosts(data);
        return data;
    };

    const loadPostDetail = (id: string | undefined) => {
        const post = getPostById(id);
        setCurrentPost(post);
        return post;
    };

    const addPost = (values: CreatePostForm) => {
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

        createPost(newPost);
        setPosts((prevPosts) => [newPost, ...prevPosts]);

        return newPost;
    };

    const votePost = (value: 1 | -1) => {
        if (!currentPost) {
            return;
        }

        const updatedPost: Post = {
            ...currentPost,
            voteCount: currentPost.voteCount + value,
        };

       syncPost(updatedPost);
    };

    const addComment = (content: string) => {
        if (!currentPost || !content.trim()) {
            return;
        }

        const newComment: CommentItem = {
            id: Date.now(),
            content: content.trim(),
            author: 'Bạn',
            voteCount: 0,
            createdAt: new Date().toISOString(),
        };

        const updatedPost: Post = {
            ...currentPost,
            comments: [...(currentPost.comments || []), newComment],
            commentCount: (currentPost.commentCount || 0) + 1,
        };

        syncPost(updatedPost);
    };

    const addReply = (commentId: number, content: string) => {
        if (!currentPost || !content.trim()) {
            return;
        }

        const newReply: ReplyItem = {
            id: Date.now(),
            content: content.trim(),
            author: 'Bạn',
            voteCount: 0,
            createdAt: new Date().toISOString(),
        };

        const updatedComments = (currentPost.comments || []).map((comment) => {
            if (comment.id === commentId) {
                return {
                    ...comment,
                    replies: [...(comment.replies || []), newReply],
                };
            }

            return comment;
        });

        const updatedPost: Post = {
            ...currentPost,
            comments: updatedComments,
            commentCount: (currentPost.commentCount || 0) + 1,
        };
        
        syncPost(updatedPost);
    };

    const voteComment = (commentId: number, value: 1 | -1) => {
        if (!currentPost) {
            return;
        }

        const updatedComments = (currentPost.comments || []).map((comment) => {
            if (comment.id === commentId) {
                return {
                    ...comment,
                    voteCount: (comment.voteCount || 0) + value,
                };
            }

            return comment;
        });

        const updatedPost: Post = {
            ...currentPost,
            comments: updatedComments,
        };

        syncPost(updatedPost);
    };

    const voteReply = (
        commentId: number,
        replyId: number,
        value: 1 | -1,
    ) => {
        if (!currentPost) {
            return;
        }

        const updatedComments = (currentPost.comments || []).map((comment) => {
            if (comment.id === commentId) {
                return {
                    ...comment,
                    replies: (comment.replies || []).map((reply) => {
                        if (reply.id === replyId) {
                            return {
                                ...reply,
                                voteCount: (reply.voteCount || 0) + value,
                            };
                        }

                        return reply;
                    }),
                };
            }

            return comment;
        });

        const updatedPost: Post = {
            ...currentPost,
            comments: updatedComments,
        };

       syncPost(updatedPost);
    };

    return {
        posts,
        currentPost,
        loadPosts,
        loadPostDetail,
        addPost,
        votePost,
        addComment,
        addReply,
        voteComment,
        voteReply,
    };
}