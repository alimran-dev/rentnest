export interface IRegisterUserPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
  role?: string;
}