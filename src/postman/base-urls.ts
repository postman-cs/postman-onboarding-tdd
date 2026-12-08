import {
  parsePostmanRegion,
  parsePostmanStack,
  resolvePostmanCliInstallUrl,
  resolvePostmanEndpoints,
  type PostmanRegion,
  type PostmanStack
} from '@postman-cs/automation-core';

export { parsePostmanRegion, parsePostmanStack, resolvePostmanCliInstallUrl };
export type { PostmanRegion, PostmanStack };

export interface PostmanEndpointProfile {
  apiBaseUrl: string;
  gatewayBaseUrl: string;
  cliInstallUrl: string;
  cliWindowsInstallUrl?: string;
}

export function resolvePostmanEndpointProfile(
  stack: PostmanStack,
  region: PostmanRegion
): PostmanEndpointProfile {
  const endpoints = resolvePostmanEndpoints(stack, region);
  return {
    apiBaseUrl: endpoints.apiBaseUrl,
    gatewayBaseUrl: endpoints.gatewayBaseUrl,
    cliInstallUrl: endpoints.cliInstallUrl,
    cliWindowsInstallUrl: endpoints.cliWindowsInstallUrl
  };
}
