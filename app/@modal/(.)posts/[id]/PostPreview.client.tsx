'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';

import Modal from '@/components/Modal/Modal';
import { fetchPostById, fetchUserById } from '@/lib/api';

import css from './PostPreview.module.css';

export default function PostPreviewClient() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const postId = Number(id);

  const {
    data: post,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['post', postId],
    queryFn: () => fetchPostById(postId),
    enabled: Number.isFinite(postId) && postId > 0,
  });

  const {
    data: user,
    isLoading: isUserLoading,
    isError: isUserError,
  } = useQuery({
    queryKey: ['user', post?.userId],
    queryFn: () => fetchUserById(post!.userId),
    enabled: !!post,
  });

  const handleClose = () => {
    router.back();
  };

  if (isLoading) {
    return <p>Loading, please wait...</p>;
  }

  if (isError || !post) {
    return <p>Something went wrong while loading the post.</p>;
  }

  return (
    <Modal onClose={handleClose}>
      <button className={css.backBtn} onClick={handleClose}>
        ← Back
      </button>

      <div className={css.post}>
        <div className={css.wrapper}>
          <div className={css.header}>
            <h2>{post.title}</h2>
          </div>

          <p className={css.content}>{post.body}</p>
        </div>

        <p className={css.user}>
          {isUserLoading ? 'Loading author...' : isUserError ? 'Author unavailable' : user?.name}
        </p>
      </div>
    </Modal>
  );
}
