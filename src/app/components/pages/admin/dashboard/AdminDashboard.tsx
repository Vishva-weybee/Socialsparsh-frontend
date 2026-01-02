import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  fetchDashboardStats,
  DashboardStats,
} from "@src/app/services/admin/dashboard";
import { useSearchObj } from "@src/app/hooks/useSearchObj";
import FilterDateRangePicker from "@src/app/components/commomComponent/common/AnalyticsWrapper.tsx/HeaderWrapper/DateRangePicker";
import { adminRelativePath } from "@src/app/helpers/relativePath";
import Loader from "@src/app/components/commomComponent/common/Loader";
import { KTSVG } from "@src/_metronic/helpers";
import { Title } from "@src/app/components/commomComponent/common/Title";
import moment from "moment";

const AdminDashboard = () => {
  const { searchObj, setSearchParams } = useSearchObj();
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState<string | undefined>(
    searchObj.StartDate
  );
  const [endDate, setEndDate] = useState<string | undefined>(searchObj.EndDate);

  const {
    data: stats,
    isPending,
    refetch,
  } = useQuery({
    queryKey: ["dashboard_stats", startDate, endDate],
    queryFn: () => fetchDashboardStats(startDate, endDate),
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    refetch();
  }, [searchObj.StartDate, searchObj.EndDate]);

  const handleDateChange = () => {
    setStartDate(searchObj.StartDate);
    setEndDate(searchObj.EndDate);
  };

  useEffect(() => {
    handleDateChange();
  }, [searchObj]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleCardClick = (
    route: string,
    filters?: { [key: string]: string }
  ) => {
    const queryParams = new URLSearchParams();
    if (startDate) queryParams.append("StartDate", startDate);
    if (endDate) queryParams.append("EndDate", endDate);
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        queryParams.append(key, value);
      });
    }
    const queryString = queryParams.toString();
    navigate(
      `${adminRelativePath(route)}${queryString ? `?${queryString}` : ""}`
    );
  };

  if (isPending) {
    return <Loader fullScreen style={{ minHeight: "73vh" }} />;
  }

  // Color schemes for cards
  const cardColors = [
    {
      bg: "#7239EA",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen025.svg",
    }, // Total Users - Purple
    {
      bg: "#7239EA",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen026.svg",
    }, // Active Users - Purple
    {
      bg: "#7239EA",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen027.svg",
    }, // Paid Users - Purple
    {
      bg: "#009EF7",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen028.svg",
    }, // Paid Plans - Blue
    {
      bg: "#009EF7",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen029.svg",
    }, // Total Revenue - Blue
    {
      bg: "#50CD89",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen030.svg",
    }, // Posts - Green
    {
      bg: "#50CD89",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen031.svg",
    }, // Websites - Green
    {
      bg: "#50CD89",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen032.svg",
    }, // Bots - Green
    {
      bg: "#50CD89",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen033.svg",
    }, // Cards - Green
    {
      bg: "#50CD89",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen034.svg",
    }, // Campaigns - Green
    {
      bg: "#F1416C",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen035.svg",
    }, // AI Calls - Pink
    {
      bg: "#50CD89",
      wave: "wave-bg-purple.svg",
      icon: "/media/icons/duotune/general/gen013.svg",
    }, // Automations
  ];

  const StatCard = ({
    title,
    value,
    onClick,
    colorScheme,
    index,
  }: {
    title: string;
    value: string | number;
    onClick?: () => void;
    colorScheme: { bg: string; wave: string; icon: string };
    index: number;
  }) => (
    <div
      className="col-lg col-sm-6 col-12"
      style={{ flex: "0 0 20%", maxWidth: "20%" }}
    >
      <div
        className="card card-flush bgi-no-repeat bgi-size-contain bgi-position-x-end cursor-pointer"
        style={{
          backgroundColor: colorScheme.bg,
          backgroundImage: `url('/media/svg/shapes/${colorScheme.wave}')`,
        }}
        onClick={onClick}
      >
        <div className="card-header pt-5 mb-3">
          <div
            className="d-flex flex-center rounded-circle h-80px w-80px"
            style={{
              border: "1px dashed rgba(255, 255, 255, 0.4)",
              backgroundColor: colorScheme.bg,
            }}
          >
            <KTSVG
              path={colorScheme.icon}
              className="svg-icon-white svg-icon-2hx"
            />
          </div>
        </div>
        <div className="card-body d-flex align-items-end mb-3">
          <div className="d-flex align-items-center">
            <span className="fs-2hx text-white fw-bold me-6">{value}</span>
            <div className="fw-bold fs-6 text-white">
              <span className="d-block">{title}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <div className="d-flex gap-4 justify-content-between pb-4 align-items-center table-header-parent">
        <Title
          titleName="Dashboard"
          breadcrumbClass="d-none"
          backbtnClass="d-none"
        >
          <div style={{ minWidth: "300px" }}>
            <FilterDateRangePicker
              rangeWithTime={false}
              placeHolder="Select Date Range"
            />
          </div>
        </Title>
      </div>

      {/* First Row - Users & Revenue */}
      <div className="row g-5 mb-5">
        <StatCard
          title="Total Users"
          value={stats?.totalUsers || 0}
          onClick={() => handleCardClick("users")}
          colorScheme={cardColors[0]}
          index={0}
        />
        <StatCard
          title="Active Users"
          value={stats?.activeUsers || 0}
          onClick={() =>
            handleCardClick("users", {
              Status: "true",
              PageNumber: "1",
              StatusId: "4",
            })
          }
          colorScheme={cardColors[1]}
          index={1}
        />
        <StatCard
          title="Paid Users"
          value={stats?.paidUsers || 0}
          onClick={() =>
            handleCardClick("users", { IsPaid: "true", PageNumber: "1" })
          }
          colorScheme={cardColors[2]}
          index={2}
        />
        <StatCard
          title="Paid Plans"
          value={stats?.paidPlans || 0}
          onClick={() =>
            handleCardClick("plan-logs", { PageNumber: "1", status: "1" })
          }
          colorScheme={cardColors[3]}
          index={3}
        />
        <StatCard
          title="Total Revenue"
          value={formatCurrency(stats?.totalRevenue || 0)}
          onClick={() =>
            handleCardClick("payment-logs", { PageNumber: "1", status: "1" })
          }
          colorScheme={cardColors[4]}
          index={4}
        />
      </div>

      {/* Second Row - Content */}
      <div className="row g-5 mb-5">
        <StatCard
          title="Posts"
          value={stats?.posts || 0}
          onClick={() => handleCardClick("manage/post")}
          colorScheme={cardColors[5]}
          index={5}
        />
        <StatCard
          title="Websites"
          value={stats?.websites || 0}
          onClick={() => handleCardClick("manage/website")}
          colorScheme={cardColors[6]}
          index={6}
        />
        <StatCard
          title="Bots"
          value={stats?.bots || 0}
          onClick={() => handleCardClick("manage/bot")}
          colorScheme={cardColors[7]}
          index={7}
        />
        <StatCard
          title="Cards"
          value={stats?.cards || 0}
          onClick={() => handleCardClick("manage/card")}
          colorScheme={cardColors[8]}
          index={8}
        />
        <StatCard
          title="Campaigns"
          value={stats?.campaigns || 0}
          onClick={() => handleCardClick("manage/campaign")}
          colorScheme={cardColors[9]}
          index={9}
        />
        {/* ADD THIS NEW CARD */}
        <StatCard
          title="Contacts"
          value={stats?.contacts || 0}
          onClick={() => handleCardClick("manage/contact")}
          colorScheme={cardColors[11]} // Using the new index from Step 1
          index={11}
        />
        <StatCard
          title="CRM"
          value={stats?.enquiries || 0}
          onClick={() => handleCardClick("manage/crm")}
          colorScheme={cardColors[11]} // Using the new index from Step 1
          index={11}
        />
      </div>

      {/* Third Row - AI */}
      <div className="row g-5">
        <StatCard
          title="AI Calls"
          value={stats?.aiCalls || 0}
          onClick={() => handleCardClick("ai-logs")}
          colorScheme={cardColors[10]}
          index={10}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
