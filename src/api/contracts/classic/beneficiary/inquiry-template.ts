import type { Result } from "../common.js";

export interface CardTemplateField {
  fieldName?: string;
  fieldDescription?: string;
  required?: string;
  restriction?: FieldRestriction;
}

export interface InquiryBeneficiaryTemplateRequest {
  countryCode?: string;
  currency?: string;
  beneficiaryType?: string;
}

export interface InquiryBeneficiaryTemplateResponse {
  result: Result;
  responseId?: string;
  cardTemplateData?: Array<CardTemplateField>;
  localCardTemplateData?: Array<CardTemplateField>;
  crossBorderCardTemplateData?: Array<CardTemplateField>;
}

export interface FieldRestriction {
  restrictionMsg?: string;
  restrictionRegex?: string;
  restrictionType?: string;
}
