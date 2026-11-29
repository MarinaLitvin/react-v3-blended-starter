'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';

import { fetchPostById, fetchUserById } from '@/lib/api';

import css from './PostDetails.module.css';

export default function PostDetailsClient() {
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

  const handleClickBack = () => {
    router.back();
  };

  if (isLoading) {
    return <p>Loading, please wait...</p>;
  }

  if (isError || !post) {
    return <p>Something went wrong while loading the post.</p>;
  }

  return (
    <main className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <button className={css.backBtn} onClick={handleClickBack}>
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
              Author: {isUserLoading ? 'Loading...' : isUserError ? 'Unknown' : user?.name}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
