import { 
  SocialAccountInfo, 
  ScheduledPost, 
  PublishResult 
} from '../types/ipc';

export const isTauriEnvironment = (): boolean => {
  return typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;
};

export const INITIAL_ACCOUNTS: SocialAccountInfo[] = [
  {
    id: 'ACC-X-01',
    platform: 'twitter',
    account_handle: '@hsini_dev',
    display_name: 'HSINI MOHAMED',
    avatar_url: '/profile.png',
    is_active: true
  },
  {
    id: 'ACC-LI-01',
    platform: 'linkedin',
    account_handle: 'hsinidev',
    display_name: 'HSINI MOHAMED • Lead Systems Architect',
    avatar_url: '/profile.png',
    is_active: true
  },
  {
    id: 'ACC-IG-01',
    platform: 'instagram',
    account_handle: '@hsini.dev.ops',
    display_name: 'Antigravity Systems',
    avatar_url: null,
    is_active: true
  },
  {
    id: 'ACC-BSKY-01',
    platform: 'bluesky',
    account_handle: 'hsini.dev.bsky.social',
    display_name: 'HSINI Dev',
    avatar_url: null,
    is_active: true
  }
];

export const INITIAL_POSTS: ScheduledPost[] = [
  {
    id: 'POST-881923',
    content: 'We just compiled all 50 standalone native desktop automation executables with Tauri v2 and React 19! 🚀\n\n→ 100% offline-first embedded SQLite\n→ Sub-50ms native vector index queries\n→ Zero duplicate node_modules overhead\n\nCheck out the full open-source monorepo on GitHub! 👇',
    scheduled_for: '2026-08-16T14:30:00Z',
    platforms: ['twitter', 'linkedin', 'bluesky'],
    media_paths: ['https://images.unsplash.com/photo-1618401471353-b98aedd04e11?w=800'],
    status: 'scheduled'
  },
  {
    id: 'POST-881924',
    content: 'Why native Rust desktop executables beat bloated cloud SaaS in 2026:\n\n1. Zero recurring cloud server maintenance bills\n2. True air-gapped data privacy with local SQLite WAL\n3. Instantaneous sub-second cold starts\n\nAre you still paying $100/mo for web schedulers?',
    scheduled_for: '2026-08-16T18:00:00Z',
    platforms: ['twitter', 'linkedin'],
    media_paths: [],
    status: 'scheduled'
  },
  {
    id: 'POST-881925',
    content: 'Deep Dive: How we orchestrated 50 parallel Tauri v2 applications in a pnpm monorepo with single-file Windows .exe distributions.',
    scheduled_for: '2026-08-15T11:00:00Z',
    platforms: ['twitter', 'linkedin', 'instagram', 'bluesky'],
    media_paths: ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800'],
    status: 'published'
  }
];

export async function getScheduledCalendar(): Promise<ScheduledPost[]> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<ScheduledPost[]>('get_scheduled_calendar', {
        startDate: '2026-08-01',
        endDate: '2026-08-31'
      });
    } catch (e) {
      console.warn('Tauri IPC get_scheduled_calendar fallback:', e);
    }
  }
  return INITIAL_POSTS;
}

export async function saveScheduledPost(post: ScheduledPost): Promise<string> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<string>('save_scheduled_post', { post });
    } catch (e) {
      console.warn('Tauri IPC save_scheduled_post fallback:', e);
    }
  }
  return post.id || 'POST-NEW';
}

export async function publishPostImmediately(postId: string): Promise<PublishResult> {
  if (isTauriEnvironment()) {
    try {
      const core = await import('@tauri-apps/api/core');
      return await core.invoke<PublishResult>('publish_post_immediately', { postId });
    } catch (e) {
      console.warn('Tauri IPC publish_post_immediately fallback:', e);
    }
  }
  return {
    success: true,
    published_urls: [
      'https://x.com/hsini_dev/status/19828392198',
      'https://linkedin.com/feed/update/urn:li:ugcPost:98129841'
    ],
    errors: []
  };
}
