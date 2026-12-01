import type { Result } from "../common.js";

export interface RfiAnswer {
  questionId?: string;
  files?: Array<RfiFile>;
  text?: string;
  textList?: Array<string>;
}

export interface RfiFile {
  fileId?: string;
  fileName?: string;
}

export interface RfiQuestion {
  id?: string;
  auditKey?: string;
  description?: string;
  answerType?: string;
  required?: boolean;
}

export interface RfiSummary {
  id?: string;
  accountId?: string;
  rfiType?: string;
  status?: string;
  instruction?: string;
  expiresAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ListRfisRequest {
  limit?: number;
  cursor?: string;
  fromCreatedAt?: string;
  toCreatedAt?: string;
  status?: string;
  rfiType?: string;
  accountId?: string;
}

export interface RespondToRfiRequest {
  id: string;
  answers: Array<RfiAnswer>;
}

export interface RetrieveRfiRequest {
  id: string;
}

export interface ListRfisResponse {
  result: Result;
  nextCursor?: string;
  prevCursor?: string;
  items?: Array<RfiSummary>;
}

export interface RespondToRfiResponse {
  result: Result;
  id?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RetrieveRfiResponse {
  result: Result;
  id?: string;
  accountId?: string;
  rfiType?: string;
  status?: string;
  instruction?: string;
  expiresAt?: string;
  questions?: Array<RfiQuestion>;
  createdAt?: string;
  updatedAt?: string;
}
