import type { Result } from "../common.js";

export interface CurrencyPair {
  sellCurrency?: string;
  buyCurrency?: string;
}

export interface QueryCalendarRequest {
  dealType: string;
  startDate: string;
  endDate: string;
  buyCurrency: string;
  sellCurrency: string;
  calendarType?: string;
}

export interface QuerySupportedCurrenciesRequest {
  dealType: string;
}

export interface QueryCalendarResponse {
  result: Result;
  availableDates?: Array<string>;
}

export interface QuerySupportedCurrenciesResponse {
  result: Result;
  currencyPairs?: Array<CurrencyPair>;
}
