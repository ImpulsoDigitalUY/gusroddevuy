export interface ProjectLink {
  url: string;
  type: 'website' | 'github' | 'instagram';
  label: string;
}

export interface ProjectResults {
  [key: string]: string;
}

export interface Partner {
  id: number;
  name: string;
  category: string;
  image: string;
  description: string;
  services: string[];
  gallery: string[];
  results?: ProjectResults;
  testimonial?: string;
  client_name?: string;
  client_role?: string;
  links?: ProjectLink[];
  year?: string;
  featured?: boolean;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Stats {
  total_projects: number;
  satisfied_clients: number;
  years_experience: number;
  team_members: number;
}

export interface PartnersData {
  partners: Partner[];
  categories: Category[];
  stats: Stats;
  empty_message: string;
}

export interface SkillGroup {
  category: string;
  icon: string;
  skills: string[];
}
