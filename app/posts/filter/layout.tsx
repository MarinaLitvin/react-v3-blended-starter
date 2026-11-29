import UsersMenu from '@/components/UsersMenu/UsersMenu';
import css from './layout.module.css';

type LayoutPostsProps = {
  children: React.ReactNode;
};

export default function LayoutPosts({ children }: LayoutPostsProps) {
  return (
    <main className={css.container}>
      <UsersMenu />
      <div className={css.postsWrapper}>{children}</div>
    </main>
  );
}
