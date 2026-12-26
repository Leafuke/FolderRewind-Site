import {groupBlogSidebarItemsByYear} from '@docusaurus/plugin-content-blog/client';
import type {Props} from '@theme/BlogSidebar/Content';

export default function BlogSidebarContent({items, ListComponent, yearGroupHeadingClassName}: Props) {
  return groupBlogSidebarItemsByYear(items).map(([year, posts]) => (
    <div key={year}>
      <h2 className={yearGroupHeadingClassName}>{year}</h2>
      <ListComponent items={posts} />
    </div>
  ));
}
