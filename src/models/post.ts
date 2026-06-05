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
  const isLoggedIn = () => Boolean(localStorage.getItem('accessToken'));

  const syncPost = async (updatedPost: Post) => {
    setCurrentPost(updatedPost);

    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === updatedPost.id) {
          return updatedPost;
        }

        return post;
      }),
    );

    await updatePost(updatedPost);
  };

  const loadPosts = async () => {
    try {
      const data = await getPosts();

      setPosts(data);

      return data;
    } catch (error) {
      console.error('Load posts failed:', error);
      setPosts([]);

      return [];
    }
  };
  const loadPostDetail = async (id: string | undefined) => {
    try {
      const post = await getPostById(id);

      setCurrentPost(post);

      return post;
    } catch (error) {
      console.error('Load post detail failed:', error);
      setCurrentPost(null);

      return null;
    }
  };

  const addPost = async (values: CreatePostForm) => {
    if (!isLoggedIn()) {
      return null;
    }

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

    const createdPost = await createPost(newPost);

    setPosts((prevPosts) => [createdPost, ...prevPosts]);

    return createdPost;
  };

  const votePost = async (value: 1 | -1) => {
    if (!isLoggedIn()) {
      return false;
    }
    if (!currentPost) {
      return;
    }

    const updatedPost: Post = {
      ...currentPost,
      voteCount: currentPost.voteCount + value,
    };

    await syncPost(updatedPost);
  };

  const addComment = async (content: string) => {
    if (!isLoggedIn()) {
      return false;
    }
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

    await syncPost(updatedPost);
  };

  const addReply = async (commentId: number, content: string) => {
    if (!isLoggedIn()) {
      return false;
    }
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

    await syncPost(updatedPost);
  };

  const voteComment = async (commentId: number, value: 1 | -1) => {
    if (!isLoggedIn()) {
      return false;
    }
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

    await syncPost(updatedPost);
  };

  const voteReply = async (
    commentId: number,
    replyId: number,
    value: 1 | -1,
  ) => {
    if (!currentPost) {
      if (!isLoggedIn()) {
        return false;
      }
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

    await syncPost(updatedPost);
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