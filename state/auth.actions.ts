export class AuthAction {
  static readonly type = '[Auth] login';
  constructor(public payload: string) { }
}
