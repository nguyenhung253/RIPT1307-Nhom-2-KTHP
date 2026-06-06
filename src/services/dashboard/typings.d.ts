declare namespace Dashboard {
  export interface DashboardStat {
    title: string;
    value: number;
    prefix?: any;
    valueStyle?: any;
    suffix?: any;
    changeText: string;
  }

  export interface AnalyticsPostData {
    day: string;
    newPosts: number;
    resolved: number;
  }

  export interface UserGrowthData {
    month: string;
    users: number;
    students: number;
    lecturers: number;
  }

  export interface InteractionData {
    name: string;
    value: number;
    color: string;
  }

  export interface RecentPostItem {
    id: string | number;
    title: string;
    author: string;
    status: string;
    views: number;
    comments: number;
    date: string;
  }

  export interface RecentUserItem {
    id: string;
    name: string;
    email: string;
    role: string;
    joinDate: string;
    status: string;
  }

  export interface ReportItem {
    id: number;
    reportType: string;
    reportedBy: string;
    status: string;
    date: string;
    severity: string;
  }
}
