import { fetchChatUserList } from "@src/app/services/admin/chat";
import {
  fetchActivePackage,
  fetchSubscriptionById,
  fetchSubscriptions,
} from "@src/app/services/admin/subscriptionPackages";
import {
  fetchLinkList,
  fetchPagesAndLinks,
} from "@src/app/services/web/headerLinks";
import { useQuery } from "@tanstack/react-query";

export const useChatUserListQuery = (ListType: string, search: string = "") => {
  return useQuery({
    queryKey: [`Chat${ListType}List`],
    queryFn: async () => fetchChatUserList(ListType, search),
    refetchOnWindowFocus: false,
  });
};

export const useFetchLinksQuery = () => {
  return useQuery({
    queryKey: [`HeaderLinks`],
    queryFn: async () => fetchLinkList(),
    refetchOnWindowFocus: false,
  });
};

export const useFetchPagesAndLinksQuery = () => {
  return useQuery({
    queryKey: [`seqHeaderLinks`],
    queryFn: async () => fetchPagesAndLinks(),
    refetchOnWindowFocus: false,
  });
};

export const useFetchSubscriptionPackagesQuery = () => {
  return useQuery({
    queryKey: [`subscription_package`],
    queryFn: async () => fetchSubscriptions(),
    refetchOnWindowFocus: false,
  });
};

export const useFetchSubscriptionPackageByIdQuery = (
  id: number,
  enabled: boolean
) => {
  return useQuery({
    queryKey: [`subscription_package_by_id`],
    queryFn: async () => fetchSubscriptionById(id),
    refetchOnWindowFocus: false,
    enabled: enabled,
  });
};

export const useActiveSubscriptionPackagesQuery = () => {
  return useQuery({
    queryKey: [`active_package`],
    queryFn: async () => fetchActivePackage(),
    refetchOnWindowFocus: false,
  });
};
