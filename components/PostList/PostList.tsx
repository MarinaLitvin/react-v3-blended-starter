import { useMutation, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';

import type { Post } from '@/types/post';
import { deletePost } from '@/lib/api';

import css from './PostList.module.css';

interface PostListProps {
  posts: Post[];
  toggleEditPost: (post: Post) => void;
}

export default function PostList({ posts, toggleEditPost }: PostListProps) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      alert('Post deleted successfully!');
    },
  });

  return (
    <ul className={css.list}>
      {posts.map((post) => (
        <li key={post.id} className={css.listItem}>
          <h2 className={css.title}>{post.title}</h2>

          <p className={css.content}>{post.body}</p>

          <div className={css.footer}>
            <Link className={css.link} href={`/posts/${post.id}`} scroll={false}>
              View details
            </Link>

            <button className={css.link} onClick={() => toggleEditPost(post)}>
              Edit
            </button>

            <button
              className={css.button}
              onClick={() => mutation.mutate(post.id)}
              disabled={mutation.isPending}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
