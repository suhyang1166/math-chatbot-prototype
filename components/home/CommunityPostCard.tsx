import type { CommunityPost } from "@/types";

export default function CommunityPostCard({ post }: { post: CommunityPost }) {
  return (
    <div className="rounded-cards border border-frost-border bg-paper p-3.5">
      <div className="mb-1.5 flex items-center gap-2">
        <span className="rounded-tags bg-lavender-wash px-2 py-0.5 text-[11px] font-medium text-midnight-ink">
          {post.tag}
        </span>
        <span className="text-[12px] text-slate">{post.authorName}</span>
      </div>
      <p className="text-[14.5px] font-semibold leading-snug text-midnight-ink">
        {post.title}
      </p>
      <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-slate">
        {post.content}
      </p>
      <div className="mt-2.5 flex items-center gap-3 text-[12px] text-slate">
        <span>❤️ {post.likeCount}</span>
        <span>💬 {post.commentCount}</span>
      </div>
    </div>
  );
}
