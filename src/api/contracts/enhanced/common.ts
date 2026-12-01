export interface Address {
  region?: string;
  state?: string;
  city?: string;
  address1?: string;
  address2?: string;
  zipCode?: string;
}

export interface Amount {
  currency: string;
  value?: number | bigint;
}

export interface UserName {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  fullName?: string;
}

export interface Result {
  resultStatus: string;
  resultCode: string;
  resultMessage?: string;
}
