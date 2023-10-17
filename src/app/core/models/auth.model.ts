export interface UserResponse {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
  IsSuccess: boolean;
  Messages: string;
  Result: {
    token: string;
    rol: {};
  };
}

export interface UserCredentials {
  username: string;
  password: string;
}

export interface responseFormLogin {
  firstName: string | null;
  username: string | null;
  lastname: string | null;
  accessRol: string | null;
  isSuccess:boolean | null;
  messages: string | null;
}

export interface requestLoginForm {
  username: string;
  password: string;
}
