import type { CoreContent } from 'pliny/utils/contentlayer';
import type { Authors, Blog } from 'contentlayer/generated';
import { slug as slugify } from 'github-slugger';
import { FeaturedPosts, RecentPosts } from '@/components/homepage';
import HomeIntro from '@/components/homepage/HomeIntro';
import featuredPostSlugs from '@/data/featuredPosts';
import siteMetadata from '@/data/siteMetadata';
import styles from '@/components/homepage/PaperSurface.module.css';

export default function Home({ posts, author }: { posts: CoreContent<Blog>[]; author?: CoreContent<Authors> }) {
  const featuredPosts = featuredPostSlugs.flatMap((slug) => posts.filter((post) => post.slug === slug));
  const topicCount = new Set(posts.flatMap((post) => post.tags.map((tag) => slugify(tag)))).size;

  return (
    <div className={styles.paper}>
      <HomeIntro author={author} postCount={posts.length} topicCount={topicCount} />
      <RecentPosts posts={posts.slice(0, 5)} />
      <FeaturedPosts posts={featuredPosts} />
      <footer className={styles.homeFooter}>
        <p>© {siteMetadata.author} · PiggyBlog</p>
      </footer>
    </div>
  );
}
