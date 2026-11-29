import axios from 'axios';

import type { Post } from '@/types/post';
import type { User } from '@/types/user';

axios.defaults.baseURL = 'https://jsonplaceholder.typicode.com';

export type FetchPostsResponse = Post[];

interface NewPostContent {
  title: string;
  body: string;
  userId: number;
}

interface EditedPost {
  id: number;
  title: string;
  body: string;
}

export const fetchPosts = async ({
  searchText,
  page,
  userId,
}: {
  searchText: string;
  page: number;
  userId?: string;
}): Promise<{ posts: Post[]; totalCount: number }> => {
  const response = await axios.get<FetchPostsResponse>('/posts', {
    params: {
      userId,
      ...(searchText !== '' && { q: searchText }),
      _page: page,
      _limit: 8,
    },
  });

  const totalCount = Number(response.headers['x-total-count']);

  return { posts: response.data, totalCount };
};

export const createPost = async (newPost: NewPostContent) => {
  const response = await axios.post<Post>('/posts', newPost);
  return response.data;
};

export const editPost = async (newDataPost: EditedPost) => {
  const response = await axios.patch<Post>(`/posts/${newDataPost.id}`, {
    title: newDataPost.title,
    body: newDataPost.body,
  });

  return response.data;
};

export const deletePost = async (postId: number) => {
  const response = await axios.delete<Post>(`/posts/${postId}`);
  return response.data;
};

// Get one post
export const fetchPostById = async (id: number): Promise<Post> => {
  const response = await axios.get<Post>(`/posts/${id}`);
  return response.data;
};

// Get all users
export const fetchUsers = async (): Promise<User[]> => {
  const response = await axios.get<User[]>('/users');
  return response.data;
};

// Get one user
export const fetchUserById = async (userId: number): Promise<User> => {
  const response = await axios.get<User>(`/users/${userId}`);
  return response.data;
};
