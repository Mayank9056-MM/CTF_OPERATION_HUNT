import { fetchEventStaus } from "@/lib/api/eventStatus";
import { useQuery } from "@tanstack/react-query";

export const useEventStatus = () => {
  return useQuery({
    queryKey: ["event-status"],
    queryFn: fetchEventStaus,
    refetchInterval: 10000,
  });
};
