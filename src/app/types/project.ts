// Project data types based on government project structure

export interface GeoCoordinates {
  lat: number;
  lng: number;
}

export interface ProjectLocation {
  county: string;
  constituency: string;
  geocoordinates: GeoCoordinates;
}

export interface ProjectBudget {
  allocated_amount_kes: number;
  disbursed_amount_kes: number;
  source: string;
}

export interface ProjectTimeline {
  start_date: string;
  expected_completion_date: string;
  last_updated: string;
}

export interface ProjectProgress {
  percentage_complete: number;
  status: 'On Track' | 'Delayed' | 'At Risk' | 'Completed' | 'Not Started';
  latest_update_summary: string;
}

export interface PublicEngagement {
  feedback_enabled: boolean;
  complaints_received: number;
  common_feedback: string;
}

export interface DataSource {
  type: string;
  retrieved_from: string;
  verification_status: string;
  links?: string[];
  last_synced: string;
}

export interface Project {
  project_id: string;
  name: string;
  description: string;
  sector: string;
  implementing_agency: string;
  location: ProjectLocation;
  budget: ProjectBudget;
  timeline: ProjectTimeline;
  progress: ProjectProgress;
  public_engagement: PublicEngagement;
  data_sources: DataSource[];
}

// Component prop types
export interface ProjectCardProps {
  project: Project;
  onClick?: (project: Project) => void;
}

export interface ProjectListProps {
  projects: Project[];
  onProjectClick?: (project: Project) => void;
  selectedProjectId?: string | null;
}

export interface InteractiveKenyaMapProps {
  selectedCounty: string | null;
  selectedConstituency: string | null;
  projects: Project[];
  onCountyClick: (countyName: string) => void;
  onConstituencyClick: (constituencyName: string) => void;
  onProjectClick?: (project: Project) => void;
}

export interface FilterToolbarProps {
  selectedCounty: string | null;
  selectedConstituency: string | null;
  selectedSector: string | null;
  selectedStatus: ProjectProgress['status'] | null;
  selectedAgency: string | null;
  counties: string[];
  constituencies: string[];
  sectors: string[];
  agencies: string[];
  onCountyChange: (county: string | null) => void;
  onConstituencyChange: (constituency: string | null) => void;
  onSectorChange: (sector: string | null) => void;
  onStatusChange: (status: ProjectProgress['status'] | null) => void;
  onAgencyChange: (agency: string | null) => void;
  onSearchChange: (search: string) => void;
}

