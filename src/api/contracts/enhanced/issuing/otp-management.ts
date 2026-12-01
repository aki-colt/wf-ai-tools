import type { Result } from "../common.js";

export interface QueryOtpConfigRequest {
}

export interface UpdateOtpConfigRequest {
  otpApiNotifyPreference: string;
}

export interface QueryOtpConfigResponse {
  result: Result;
  otpApiNotifyPreference?: string;
}

export interface UpdateOtpConfigResponse {
  result: Result;
}
