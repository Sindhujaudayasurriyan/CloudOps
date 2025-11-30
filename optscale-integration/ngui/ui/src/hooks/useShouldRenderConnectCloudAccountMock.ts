import { isEmptyArray } from "utils/arrays";
import { useAllDataSources } from "./coreData/useAllDataSources";

export const useShouldRenderConnectCloudAccountMock = (dataSourceType?: string) => {
  const dataSources = useAllDataSources();

  // Always return false to disable the mock system and show real components with mock data
  return false;
};
