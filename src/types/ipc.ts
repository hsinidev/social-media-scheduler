export interface SocialAccountInfo {
  id: string;
  platform: 'twitter' | 'linkedin' | 'instagram' | 'bluesky';
  account_handle: string;
  display_name: string;
  avatar_url: string | null;
  is_active: boolean;
}

export interface ScheduledPost {
  id: string;
  content: string;
  scheduled_for: string;
  platforms: Array<'twitter' | 'linkedin' | 'instagram' | 'bluesky'>;
  media_paths: string[];
  status: 'draft' | 'scheduled' | 'publishing' | 'published' | 'failed';
}

export interface PublishResult {
  success: boolean;
  published_urls: string[];
  errors: string[];
}
