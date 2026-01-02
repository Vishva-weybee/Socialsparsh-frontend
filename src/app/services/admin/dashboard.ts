import axios, { AxiosResponse } from "axios";
import { GET_DASHBOARD_STATS } from "@src/app/helpers/config";
import moment from "moment";

export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  paidUsers: number;
  paidPlans: number;
  totalRevenue: number;
  posts: number;
  websites: number;
  bots: number;
  cards: number;
  campaigns: number;
  aiCalls: number;
  contacts: number; // <--- Add this
  enquiries: number;
  // Backend returns PascalCase, map them
  TotalUsers?: number;
  ActiveUsers?: number;
  PaidUsers?: number;
  PaidPlans?: number;
  TotalRevenue?: number;
  Posts?: number;
  Websites?: number;
  Bots?: number;
  Cards?: number;
  Campaigns?: number;
  Contacts?: number;
  Enquiries?: number;
  AICalls?: number;
}

interface DashboardStatsResponse {
  success: boolean;
  data: DashboardStats;
  message?: string;
  error?: {
    errorCode: number;
    errorMessage: string;
  };
}

export const fetchDashboardStats = async (
  startDate?: string,
  endDate?: string
): Promise<DashboardStats> => {
  const params: any = {};

  if (startDate) {
    // Convert from DD-MM-YYYY to YYYY-MM-DD for backend
    params.startDate = moment(startDate, "DD-MM-YYYY").format("YYYY-MM-DD");
  }

  if (endDate) {
    params.endDate = moment(endDate, "DD-MM-YYYY").format("YYYY-MM-DD");
  }

  const response: AxiosResponse<DashboardStatsResponse> = await axios.get(
    GET_DASHBOARD_STATS,
    { params }
  );

  const data = response.data.data;

  // Map PascalCase to camelCase for consistency
  return {
    totalUsers: data.TotalUsers ?? data.totalUsers ?? 0,
    activeUsers: data.ActiveUsers ?? data.activeUsers ?? 0,
    paidUsers: data.PaidUsers ?? data.paidUsers ?? 0,
    paidPlans: data.PaidPlans ?? data.paidPlans ?? 0,
    totalRevenue: data.TotalRevenue ?? data.totalRevenue ?? 0,
    posts: data.Posts ?? data.posts ?? 0,
    websites: data.Websites ?? data.websites ?? 0,
    bots: data.Bots ?? data.bots ?? 0,
    cards: data.Cards ?? data.cards ?? 0,
    campaigns: data.Campaigns ?? data.campaigns ?? 0,
    aiCalls: data.AICalls ?? data.aiCalls ?? 0,
    contacts: data.Contacts ?? data.contacts ?? 0,
    enquiries: data.Enquiries ?? data.enquiries ?? 0,
  };
};
