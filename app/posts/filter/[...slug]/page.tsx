import type { Metadata } from 'next';

import { fetchPosts, fetchUserById } from '@/lib/api';
import PostsClient from './Posts.client';

interface Props {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const userId = slug[0] ?? 'All';

  if (userId === 'All') {
    return {
      title: 'All posts',
      description: 'Posts from all users',
    };
  }

  const parsedUserId = Number(userId);

  if (!Number.isInteger(parsedUserId) || parsedUserId <= 0) {
    return {
      title: 'Posts',
    };
  }

  try {
    const user = await fetchUserById(parsedUserId);

    return {
      title: `Posts by ${user.name}`,
      description: `Posts created by ${user.name}`,
    };
  } catch {
    return {
      title: 'Posts',
    };
  }
}

export default async function PostsPage({ params }: Props) {
  const { slug } = await params;
  const userId = slug[0] ?? 'All';

  const initialData = await fetchPosts({
    searchText: '',
    page: 1,
    ...(userId !== 'All' && { userId }),
  });

  return <PostsClient key={userId} userId={userId} initialData={initialData} />;
}
