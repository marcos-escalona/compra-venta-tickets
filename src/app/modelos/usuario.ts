export interface LoginRequest {
  name: string;
  pwd: string;
}

export interface LoginResponse {
  token:  string; 
  userId: string;
  email:  string;
}

export interface RegistroRequest {
  email: string;
  pwd1: string;
  pwd2: string;
}

export interface Usuario {
  name: string;
  token?: string;
}