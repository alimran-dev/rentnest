export interface IRegisterUserPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
  role?: string;
}

export interface ILoginUserPayload {
  email: string;
  password: string;
}