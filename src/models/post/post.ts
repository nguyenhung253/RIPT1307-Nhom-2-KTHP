import { useState } from 'react';
import { message } from 'antd';
import {
  getPosts,
  getPostById,
  createPostApi,
  voteApi,
  addCommentApi,
  getCommentsApi,
} from '@/services/post';

export default function usePostModel() {
  const [posts, setPosts] = useState<Post.Post[]>([]);
  const [currentPost, setCurrentPost] = useState<Post.Post | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const isLoggedIn = () => Boolean(localStorage.getItem('token'));

  const loadPosts = async (params?: {
    search?: string;
    tag?: string;
    sort?: 'latest' | 'oldest' | 'top';
  }) => {
    setLoading(true);
    try {
      const search = params?.hasOwnProperty('search') ? params.search : searchQuery;
      const tag = params?.hasOwnProperty('tag') ? params.tag : selectedTag;
      const sort = params?.sort || 'latest';

      if (params?.hasOwnProperty('search')) {
        setSearchQuery(params.search || '');
      }
      if (params?.hasOwnProperty('tag')) {
        setSelectedTag(params.tag || '');
      }

      const data = await getPosts({ search, tag, sort });
      setPosts(data);
      return data;
    } catch (error) {
      console.error('Load posts failed:', error);
      setPosts([]);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const loadPostDetail = async (id: string | undefined) => {
    setLoading(true);
    try {
      if (!id) return null;
      const [post, comments] = await Promise.all([
        getPostById(id),
        getCommentsApi(id),
      ]);
      if (post) {
        post.comments = comments;
      }
      setCurrentPost(post);
      return post;
    } catch (error) {
      console.error('Load post detail failed:', error);
      setCurrentPost(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const addPost = async (values: Post.CreatePostForm) => {
    if (!isLoggedIn()) {
      return null;
    }
    try {
      const createdPost = await createPostApi(values.title, values.content, values.tags);
      setPosts((prevPosts) => [createdPost, ...prevPosts]);
      return createdPost;
    } catch (error: any) {
      console.error('Create post failed:', error);
      const responseData = error?.response?.data;
      let msg = responseData?.message || 'Tạo bài viết thất bại';
      if (responseData?.errors && Array.isArray(responseData.errors)) {
        msg = responseData.errors.map((e: any) => `${e.field}: ${e.message}`).join('\n');
      }
      message.error(msg);
      return null;
    }
  };

  const votePost = async (value: 1 | -1) => {
    if (!isLoggedIn() || !currentPost) {
      return false;
    }
    try {
      await voteApi('post', currentPost.id, value);
      // reload detail to get the latest vote count
      await loadPostDetail(currentPost.id.toString());
      return true;
    } catch (error) {
      console.error('Vote post failed:', error);
      return false;
    }
  };

  const addComment = async (content: string) => {
    if (!isLoggedIn() || !currentPost || !content.trim()) {
      return false;
    }
    try {
      const newComment = await addCommentApi(currentPost.id, content.trim());
      setCurrentPost((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          comments: [...(prev.comments || []), newComment],
          commentCount: (prev.commentCount || 0) + 1,
        };
      });
      return true;
    } catch (error) {
      console.error('Add comment failed:', error);
      return false;
    }
  };

  const addReply = async (commentId: string | number, content: string) => {
    if (!isLoggedIn() || !currentPost || !content.trim()) {
      return false;
    }
    try {
      const newReply = await addCommentApi(currentPost.id, content.trim(), commentId);
      setCurrentPost((prev) => {
        if (!prev) return null;
        const updatedComments = (prev.comments || []).map((comment) => {
          if (comment.id === commentId) {
            return {
              ...comment,
              replies: [...(comment.replies || []), newReply],
            };
          }
          return comment;
        });
        return {
          ...prev,
          comments: updatedComments,
          commentCount: (prev.commentCount || 0) + 1,
        };
      });
      return true;
    } catch (error) {
      console.error('Add reply failed:', error);
      return false;
    }
  };

  const voteComment = async (commentId: string | number, value: 1 | -1) => {
    if (!isLoggedIn() || !currentPost) {
      return false;
    }
    try {
      await voteApi('comment', commentId, value);
      // reload comments to get latest vote counts
      const comments = await getCommentsApi(currentPost.id);
      setCurrentPost((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          comments,
        };
      });
      return true;
    } catch (error) {
      console.error('Vote comment failed:', error);
      return false;
    }
  };

  const voteReply = async (
    commentId: string | number,
    replyId: string | number,
    value: 1 | -1,
  ) => {
    if (!isLoggedIn() || !currentPost) {
      return false;
    }
    try {
      await voteApi('comment', replyId, value);
      // reload comments to get latest vote counts
      const comments = await getCommentsApi(currentPost.id);
      setCurrentPost((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          comments,
        };
      });
      return true;
    } catch (error) {
      console.error('Vote reply failed:', error);
      return false;
    }
  };

  return {
    posts,
    currentPost,
    searchQuery,
    setSearchQuery,
    selectedTag,
    setSelectedTag,
    loading,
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
