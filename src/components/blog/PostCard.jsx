import React from 'react';
import { ArrowIcon } from '../ui/primitives';

export const formatDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export function PostMeta({ post, light = false }) {
  return (
    <span className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[13.5px] ${light ? 'text-ink/60' : 'text-white/60'}`}>
      <span className={`font-medium ${light ? 'text-brand' : 'text-brand-soft'}`}>{post.category}</span>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span>{post.minutes} min read</span>
    </span>
  );
}

export default function PostCard({ post }) {
  return (
    <a href={post.path} className="group flex h-full flex-col rounded-[24px] border border-ink/[0.08] bg-white p-7 text-ink transition-colors hover:border-brand/40 sm:p-8">
      <PostMeta post={post} light />
      <span className="mt-5 text-[24px] font-medium leading-[1.18]">{post.title}</span>
      <span className="mt-3 text-[15.5px] leading-[1.65] text-ink/65">{post.excerpt}</span>
      <span className="mt-auto inline-flex items-center gap-2 pt-7 text-[15px] font-medium text-brand">
        Read the article <ArrowIcon className="transition-transform group-hover:translate-x-1" />
      </span>
    </a>
  );
}
