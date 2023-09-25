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

export interface responseGeneral {
  IsSuccess: boolean;
  Messages: string;
  Result: {};
}

export interface responseFormLogin {
  Token: string;
  username: string;
  lastname: string;
  accessRol: string;
}

export interface requestLoginForm {
  username: string;
  password: string;
}
