import { MOCK_COMMUNITY_POSTS } from "@/lib/constants";
import CommunityPostCard from "./CommunityPostCard";

export default function CommunityTab() {
  return (
    <div className="flex h-full w-full flex-col bg-lavender-wash">
      <header className="shrink-0 border-b border-frost-border bg-paper px-4 py-3">
        <p className="text-[16px] font-semibold text-midnight-ink">
          커뮤니티
        </p>
        <p className="text-xs text-slate">
          공부 팁과 후기를 나눠보세요 · 게시글 {MOCK_COMMUNITY_POSTS.length}개
        </p>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-2.5">
          {MOCK_COMMUNITY_POSTS.map((post) => (
            <CommunityPostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
