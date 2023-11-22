import { responseFormLogin as AuthStateModel } from "src/app/core/models/auth.model";

export class LoginAction {
  static readonly type = '[Auth] login';
  constructor(public payload: AuthStateModel) { }
}

export class LogoutAction {
  static readonly type = '[Auth] logout';
  constructor(public payload: AuthStateModel) { }
}

export class UpdateAccessRolAction {
  static readonly type = '[Auth] Update AccessRol';
  constructor(public accessRol: string) {}
}

export class UpdateActivateAction {
  static readonly type = '[Auth] Update Activate';
  constructor(public accessActivate: boolean) {}
}
