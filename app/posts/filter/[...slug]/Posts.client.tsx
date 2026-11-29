'use client';

import { useState } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';

import PostList from '@/components/PostList/PostList';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import Modal from '@/components/Modal/Modal';
import EditPostForm from '@/components/EditPostForm/EditPostForm';
import CreatePostForm from '@/components/CreatePostForm/CreatePostForm';

import { fetchPosts } from '@/lib/api';
import type { Post } from '@/types/post';

import css from './page.module.css';

interface PostsClientProps {
  userId: string;
  initialData: {
    posts: Post[];
    totalCount: number;
  };
}

export default function PostsClient({ userId, initialData }: PostsClientProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editedPost, setEditedPost] = useState<Post | null>(null);

  const { data } = useQuery({
    queryKey: ['posts', searchQuery, currentPage, userId],
    queryFn: () =>
      fetchPosts({
        searchText: searchQuery,
        page: currentPage,
        ...(userId !== 'All' && { userId }),
      }),
    placeholderData: keepPreviousData,
    initialData: searchQuery === '' && currentPage === 1 ? initialData : undefined,
  });

  const handleCreatePost = () => {
    setEditedPost(null);
    setIsModalOpen(true);
  };

  const handleEditPost = (post: Post) => {
    setEditedPost(post);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditedPost(null);
  };

  const changeSearchQuery = useDebouncedCallback((newQuery: string) => {
    setCurrentPage(1);
    setSearchQuery(newQuery);
  }, 300);

  const totalPages = Math.ceil((data?.totalCount ?? 0) / 8);
  const posts = data?.posts ?? [];

  return (
    <div className={css.app}>
      <main className={css.main}>
        <section className={css.postsSection}>
          <header className={css.toolbar}>
            <SearchBox onSearch={changeSearchQuery} />

            {totalPages > 1 && (
              <Pagination
                totalPages={totalPages}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            )}

            <button className={css.button} onClick={handleCreatePost}>
              Create post +
            </button>
          </header>

          {isModalOpen && (
            <Modal onClose={handleCloseModal}>
              {editedPost ? (
                <EditPostForm initialValues={editedPost} onClose={handleCloseModal} />
              ) : (
                <CreatePostForm onClose={handleCloseModal} />
              )}
            </Modal>
          )}

          {posts.length > 0 && <PostList posts={posts} toggleEditPost={handleEditPost} />}
        </section>
      </main>
    </div>
  );
}
