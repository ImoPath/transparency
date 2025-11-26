import { Project } from '@/app/types/project';

export const sampleProjects: Project[] = [
  {
    project_id: 'KE-GOV-2025-00123',
    name: 'Rural Water Access Program - Machakos County',
    description:
      'A government-funded water infrastructure project aimed at providing clean and affordable water to rural households in Machakos. Includes construction of boreholes, water tanks, and pipeline connections.',
    sector: 'Water & Sanitation',
    implementing_agency: 'Ministry of Water, Sanitation and Irrigation',
    location: {
      county: 'Machakos',
      constituency: 'Mwala',
      geocoordinates: {
        lat: -1.5173,
        lng: 37.2596,
      },
    },
    budget: {
      allocated_amount_kes: 250000000,
      disbursed_amount_kes: 180000000,
      source: 'National Development Budget 2024/2025',
    },
    timeline: {
      start_date: '2024-04-15',
      expected_completion_date: '2025-12-20',
      last_updated: '2025-02-26',
    },
    progress: {
      percentage_complete: 65,
      status: 'On Track',
      latest_update_summary:
        'Drilling of 8 out of 12 boreholes completed. Pipeline distribution to nearby villages underway.',
    },
    public_engagement: {
      feedback_enabled: true,
      complaints_received: 4,
      common_feedback: 'Delay in distribution system in two villages.',
    },
    data_sources: [
      {
        type: 'Official Government Database',
        retrieved_from: 'https://data.go.ke/projects',
        verification_status: 'Verified by Ministry of ICT and Digital Economy',
        last_synced: '2025-02-26T09:30:00EAT',
      },
      {
        type: 'County Project Dashboard',
        retrieved_from: 'https://machakos.go.ke/projects',
        verification_status: 'Cross-verified by County Development Office',
        last_synced: '2025-02-20T15:45:00EAT',
      },
      {
        type: 'National Budget Allocation Dataset',
        retrieved_from: 'https://treasury.go.ke/budget-data',
        verification_status: 'Confirmed via FY 2024/25 Reports',
        last_synced: '2025-02-15T12:10:00EAT',
      },
    ],
  },
  {
    project_id: 'KE-GOV-2025-00245',
    name: 'Nairobi-Mombasa Highway Expansion',
    description:
      'Expansion of the main highway connecting Nairobi to Mombasa to improve traffic flow and reduce travel time. Includes widening of existing lanes and construction of new bypass routes.',
    sector: 'Transport & Infrastructure',
    implementing_agency: 'Kenya National Highways Authority',
    location: {
      county: 'Nairobi',
      constituency: 'Westlands',
      geocoordinates: {
        lat: -1.2921,
        lng: 36.8219,
      },
    },
    budget: {
      allocated_amount_kes: 5000000000,
      disbursed_amount_kes: 3200000000,
      source: 'National Development Budget 2024/2025',
    },
    timeline: {
      start_date: '2023-01-15',
      expected_completion_date: '2025-08-30',
      last_updated: '2025-02-25',
    },
    progress: {
      percentage_complete: 65,
      status: 'On Track',
      latest_update_summary:
        'Phase 1 completed. Phase 2 construction underway with 40% of new lanes completed.',
    },
    public_engagement: {
      feedback_enabled: true,
      complaints_received: 12,
      common_feedback: 'Traffic disruptions during construction hours.',
    },
    data_sources: [
      {
        type: 'Official Government Database',
        retrieved_from: 'https://data.go.ke/projects',
        verification_status: 'Verified by Ministry of Transport',
        last_synced: '2025-02-25T10:15:00EAT',
      },
    ],
  },
  {
    project_id: 'KE-GOV-2025-00367',
    name: 'Kisumu Water Treatment Plant',
    description:
      'Construction of a new water treatment facility to serve the growing population of Kisumu. Includes modern filtration systems and distribution network upgrades.',
    sector: 'Water & Sanitation',
    implementing_agency: 'Ministry of Water, Sanitation and Irrigation',
    location: {
      county: 'Kisumu',
      constituency: 'Kisumu Central',
      geocoordinates: {
        lat: -0.1022,
        lng: 34.7619,
      },
    },
    budget: {
      allocated_amount_kes: 1200000000,
      disbursed_amount_kes: 540000000,
      source: 'National Development Budget 2024/2025',
    },
    timeline: {
      start_date: '2023-03-01',
      expected_completion_date: '2025-11-15',
      last_updated: '2025-02-24',
    },
    progress: {
      percentage_complete: 45,
      status: 'On Track',
      latest_update_summary:
        'Foundation work completed. Main treatment building construction at 60%.',
    },
    public_engagement: {
      feedback_enabled: true,
      complaints_received: 2,
      common_feedback: 'Positive feedback on project progress.',
    },
    data_sources: [
      {
        type: 'Official Government Database',
        retrieved_from: 'https://data.go.ke/projects',
        verification_status: 'Verified by Ministry of Water, Sanitation and Irrigation',
        last_synced: '2025-02-24T14:20:00EAT',
      },
      {
        type: 'County Project Dashboard',
        retrieved_from: 'https://kisumu.go.ke/projects',
        verification_status: 'Cross-verified by County Development Office',
        last_synced: '2025-02-20T09:00:00EAT',
      },
    ],
  },
  {
    project_id: 'KE-GOV-2024-00489',
    name: 'Eldoret Airport Terminal Upgrade',
    description:
      'Modernization of Eldoret Airport terminal to accommodate increased passenger traffic. Includes expansion of terminal building and upgrade of runway facilities.',
    sector: 'Transport & Infrastructure',
    implementing_agency: 'Kenya Airports Authority',
    location: {
      county: 'Uasin Gishu',
      constituency: 'Eldoret North',
      geocoordinates: {
        lat: 0.4044,
        lng: 35.2699,
      },
    },
    budget: {
      allocated_amount_kes: 800000000,
      disbursed_amount_kes: 0,
      source: 'National Development Budget 2024/2025',
    },
    timeline: {
      start_date: '2024-06-01',
      expected_completion_date: '2026-03-31',
      last_updated: '2025-02-23',
    },
    progress: {
      percentage_complete: 0,
      status: 'Not Started',
      latest_update_summary: 'Project planning phase completed. Awaiting contractor selection.',
    },
    public_engagement: {
      feedback_enabled: true,
      complaints_received: 0,
      common_feedback: 'Community awaiting project commencement.',
    },
    data_sources: [
      {
        type: 'Official Government Database',
        retrieved_from: 'https://data.go.ke/projects',
        verification_status: 'Verified by Kenya Airports Authority',
        last_synced: '2025-02-23T11:30:00EAT',
      },
    ],
  },
  {
    project_id: 'KE-GOV-2022-00512',
    name: 'Mombasa Port Expansion Phase 2',
    description:
      'Second phase of the port expansion project to increase cargo handling capacity. Includes construction of new berths and container handling facilities.',
    sector: 'Transport & Infrastructure',
    implementing_agency: 'Kenya Ports Authority',
    location: {
      county: 'Mombasa',
      constituency: 'Mvita',
      geocoordinates: {
        lat: -4.0435,
        lng: 39.6636,
      },
    },
    budget: {
      allocated_amount_kes: 3000000000,
      disbursed_amount_kes: 3000000000,
      source: 'National Development Budget 2022/2023',
    },
    timeline: {
      start_date: '2022-01-10',
      expected_completion_date: '2023-12-15',
      last_updated: '2023-12-20',
    },
    progress: {
      percentage_complete: 100,
      status: 'Completed',
      latest_update_summary:
        'Project completed successfully. All berths operational and handling increased cargo volumes.',
    },
    public_engagement: {
      feedback_enabled: false,
      complaints_received: 0,
      common_feedback: 'Project completed successfully.',
    },
    data_sources: [
      {
        type: 'Official Government Database',
        retrieved_from: 'https://data.go.ke/projects',
        verification_status: 'Verified by Kenya Ports Authority',
        last_synced: '2023-12-20T16:00:00EAT',
      },
    ],
  },
  {
    project_id: 'KE-GOV-2025-00634',
    name: 'Nakuru Industrial Park Development',
    description:
      'Development of a new industrial park to attract manufacturing companies and create jobs. Includes infrastructure development, utilities, and access roads.',
    sector: 'Economic Development',
    implementing_agency: 'Ministry of Trade, Investment and Industry',
    location: {
      county: 'Nakuru',
      constituency: 'Nakuru Town West',
      geocoordinates: {
        lat: -0.3031,
        lng: 36.0800,
      },
    },
    budget: {
      allocated_amount_kes: 2500000000,
      disbursed_amount_kes: 750000000,
      source: 'National Development Budget 2024/2025',
    },
    timeline: {
      start_date: '2023-05-20',
      expected_completion_date: '2026-06-30',
      last_updated: '2025-02-22',
    },
    progress: {
      percentage_complete: 30,
      status: 'On Track',
      latest_update_summary:
        'Site clearing and access road construction completed. Utility installation in progress.',
    },
    public_engagement: {
      feedback_enabled: true,
      complaints_received: 3,
      common_feedback: 'Requests for local employment opportunities.',
    },
    data_sources: [
      {
        type: 'Official Government Database',
        retrieved_from: 'https://data.go.ke/projects',
        verification_status: 'Verified by Ministry of Trade, Investment and Industry',
        last_synced: '2025-02-22T13:45:00EAT',
      },
      {
        type: 'County Project Dashboard',
        retrieved_from: 'https://nakuru.go.ke/projects',
        verification_status: 'Cross-verified by County Development Office',
        last_synced: '2025-02-18T10:30:00EAT',
      },
    ],
  },
  {
    project_id: 'KE-GOV-2025-00756',
    name: 'Thika Road Improvement Project',
    description:
      'Road improvement and expansion project along Thika Road to reduce congestion. Includes lane widening, junction improvements, and pedestrian facilities.',
    sector: 'Transport & Infrastructure',
    implementing_agency: 'Kenya National Highways Authority',
    location: {
      county: 'Kiambu',
      constituency: 'Thika Town',
      geocoordinates: {
        lat: -1.0332,
        lng: 37.0697,
      },
    },
    budget: {
      allocated_amount_kes: 1800000000,
      disbursed_amount_kes: 990000000,
      source: 'National Development Budget 2024/2025',
    },
    timeline: {
      start_date: '2023-02-10',
      expected_completion_date: '2025-09-30',
      last_updated: '2025-02-21',
    },
    progress: {
      percentage_complete: 55,
      status: 'On Track',
      latest_update_summary:
        'Main carriageway improvements at 70%. Junction upgrades and pedestrian facilities in progress.',
    },
    public_engagement: {
      feedback_enabled: true,
      complaints_received: 8,
      common_feedback: 'Traffic delays during peak hours due to construction.',
    },
    data_sources: [
      {
        type: 'Official Government Database',
        retrieved_from: 'https://data.go.ke/projects',
        verification_status: 'Verified by Ministry of Transport',
        last_synced: '2025-02-21T08:15:00EAT',
      },
    ],
  },
];

