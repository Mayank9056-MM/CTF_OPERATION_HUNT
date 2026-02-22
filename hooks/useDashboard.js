import { fetchDashboardData } from "@/lib/api/dashboard";
import { useQuery } from "@tanstack/react-query";

export const useDashboard = () => {
  const query = useQuery({
    queryKey: ["dashboard"],
    queryFn: fetchDashboardData,
  });

  return {
    data: query.data,
    isLoading: query.isLoading,
    isError: query.isError,
  };
};
