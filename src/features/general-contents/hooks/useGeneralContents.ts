import { useQuery } from "@tanstack/react-query";
import { generalContentsApi } from "../api/generalContentsApi";

export function useGeneralContents() {
  return useQuery({
    queryKey: ["general-contents"],
    queryFn: generalContentsApi.get,
  });
}
