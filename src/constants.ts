import { 
  LayoutDashboard, 
  User, 
  MessageSquare, 
  FileText, 
  Map, 
  Users, 
  Trophy, 
  Settings, 
  HelpCircle,
  LogOut
} from 'lucide-react';

export type Page = 'dashboard' | 'profile' | 'ai-helper' | 'resume-analyzer' | 'roadmap' | 'community' | 'challenges';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'ai-helper', label: 'AI Helper', icon: MessageSquare },
  { id: 'resume-analyzer', label: 'Resume Analyzer', icon: FileText },
  { id: 'roadmap', label: 'My Roadmap', icon: Map },
  { id: 'community', label: 'Community', icon: Users },
  { id: 'challenges', label: 'Challenges', icon: Trophy },
] as const;

export const SECONDARY_NAV = [
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'help', label: 'Help Center', icon: HelpCircle },
] as const;
