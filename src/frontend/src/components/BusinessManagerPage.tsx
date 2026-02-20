import React, { useMemo } from "react";
import {
  useBusinessMetrics,
  useEnrollmentTrends,
  useRevenueTrends,
  useFamilyList,
} from "../hooks/useQueries";
import { PageCard } from "./shared/PageCard";
import { StatCard } from "./shared/StatCard";
import { TrendChart } from "./shared/TrendChart";
import { EmptyState } from "./shared/EmptyState";
import {
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { formatNanoseconds } from "../utils/dateHelpers";
import { CHART_COLORS } from "../utils/chartColors";

export const BusinessManagerPage: React.FC = () => {
  const {
    data: metrics,
    isLoading: metricsLoading,
    error: metricsError,
  } = useBusinessMetrics();
  const {
    data: enrollmentTrends = [],
    isLoading: enrollmentLoading,
  } = useEnrollmentTrends();
  const {
    data: revenueTrends = [],
    isLoading: revenueLoading,
  } = useRevenueTrends();
  const {
    data: familyList = [],
    isLoading: familyListLoading,
  } = useFamilyList();

  // Sort family list by enrollment date (most recent first)
  const sortedFamilies = useMemo(() => {
    return [...familyList].sort((a, b) => Number(b.enrollmentDate - a.enrollmentDate));
  }, [familyList]);

  const isLoading =
    metricsLoading || enrollmentLoading || revenueLoading || familyListLoading;

  if (metricsError) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-medium text-foreground">
            Business Manager
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Track enrollment, revenue, and family metrics
          </p>
        </div>
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error Loading Business Metrics</AlertTitle>
          <AlertDescription>
            {metricsError instanceof Error
              ? metricsError.message
              : "Failed to load business metrics. Please try again later."}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-medium text-foreground">
          Business Manager
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Track enrollment, revenue, and family metrics
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Enrolled Users"
          value={metrics?.totalEnrolledUsers ?? 0}
          icon={Users}
          changeType="neutral"
        />
        <StatCard
          title="Total Families"
          value={familyList.length}
          icon={Users}
          changeType="neutral"
        />
        <StatCard
          title="Total Revenue"
          value={`$${metrics?.totalRevenue ?? 0}`}
          icon={DollarSign}
          changeType="positive"
        />
        <StatCard
          title="MRR"
          value={`$${metrics?.MRR ?? 0}`}
          icon={TrendingUp}
          changeType="positive"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PageCard title="Enrollment Growth" subtitle="Last 12 months">
          {enrollmentTrends.length > 0 ? (
            <TrendChart
              data={enrollmentTrends}
              type="line"
              dataKey="count"
              xKey="month"
              color={CHART_COLORS.primary}
            />
          ) : (
            <div className="h-[200px] flex items-center justify-center text-muted-foreground">
              <p>No enrollment data available</p>
            </div>
          )}
        </PageCard>

        <PageCard title="Revenue Trends" subtitle="Last 12 months">
          {revenueTrends.length > 0 ? (
            <TrendChart
              data={revenueTrends}
              type="bar"
              dataKey="revenue"
              xKey="month"
              color={CHART_COLORS.success}
            />
          ) : (
            <div className="h-[200px] flex items-center justify-center text-muted-foreground">
              <p>No revenue data available</p>
            </div>
          )}
        </PageCard>
      </div>

      {/* Family Overview Table */}
      <PageCard title="Family Overview" subtitle={`${familyList.length} families enrolled`}>
        {sortedFamilies.length > 0 ? (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Family Name</TableHead>
                  <TableHead>Enrollment Date</TableHead>
                  <TableHead className="text-center">Members</TableHead>
                  <TableHead className="text-center">Status</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedFamilies.map((family) => (
                  <TableRow key={family.familyId.toString()}>
                    <TableCell className="font-medium">
                      {family.familyName}
                    </TableCell>
                    <TableCell>
                      {formatNanoseconds(family.enrollmentDate, "MMM dd, yyyy")}
                    </TableCell>
                    <TableCell className="text-center">
                      {Number(family.memberCount)}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant={
                          family.subscriptionStatus === "active"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {family.subscriptionStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      ${Number(family.totalRevenue)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <EmptyState
            icon={<Users className="w-12 h-12 text-primary" />}
            title="No Families Yet"
            description="Family enrollment data will appear here once families start using the platform."
          />
        )}
      </PageCard>
    </div>
  );
};
