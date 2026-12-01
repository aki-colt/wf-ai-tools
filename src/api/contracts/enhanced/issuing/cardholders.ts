import type { Result, UserName } from "../common.js";

export interface CardholderRecord {
  id?: string;
  type?: string;
  status?: string;
  personInfo?: PersonInfo;
  nationality?: string;
  createdAt?: string;
}

export interface Identification {
  fileList?: Array<IdentificationFile>;
}

export interface IdentificationFile {
  fileKey?: string;
  fileName?: string;
}

export interface PersonInfo {
  userName?: UserName;
  dateOfBirth?: string;
}

export interface CreateCardholderRequest {
  requestId: string;
  type: string;
  personInfo: PersonInfo;
  nationality: string;
  identification: Identification;
}

export interface DeleteCardholderRequest {
  id: string;
}

export interface ListCardholdersRequest {
  status?: string;
  limit: number;
  cursor?: string;
}

export interface QueryCardholderRequest {
  id: string;
}

export interface CreateCardholderResponse {
  result: Result;
  id?: string;
  type?: string;
  status?: string;
  personInfo?: PersonInfo;
  nationality?: string;
  createdAt?: string;
}

export interface DeleteCardholderResponse {
  result: Result;
}

export interface ListCardholdersResponse {
  result: Result;
  items?: Array<CardholderRecord>;
  nextCursor?: string;
  prevCursor?: string;
  totalCount?: number;
}

export interface QueryCardholderResponse {
  result: Result;
  id?: string;
  type?: string;
  status?: string;
  personInfo?: PersonInfo;
  nationality?: string;
  createdAt?: string;
}
