import { State, Action, StateContext, Selector } from '@ngxs/store';
import { responseFormLogin as AuthStateModel } from 'src/app/core/models/auth.model';


@State<AuthStateModel>({
  name: 'auth',
  defaults: {
    token: null,
    username: null,
    lastname: null,
    accessRol: null,
    isAuthenticated: false
  }
})
export class AuthState {
  @Action(Login)
  login(ctx: StateContext<AuthStateModel>, action: Login) {
    const state = ctx.getState();
    ctx.setState({
      ...state,
      token: action.payload.token,
      username: action.payload.username,
      lastname: action.payload.lastname,
      accessRol: action.payload.accessRol,
      isAuthenticated: true
    });
  }

  @Action(Logout)
  logout(ctx: StateContext<AuthStateModel>) {
    const state = ctx.getState();
    ctx.setState({
      ...state,
      token: null,
      username: null,
      lastname: null,
      accessRol: null,
      isAuthenticated: false
    });
  }

  @Selector()
  static selectIsAuthenticated(state: AuthStateModel) {
    return state.isAuthenticated;
  }

  @Selector()
  static getInfo(state: AuthStateModel) {
    return state;
  }
}

export class Login {
  static readonly type = '[Auth] Login';
  constructor(public payload: AuthStateModel) {}
}

export class Logout {
  static readonly type = '[Auth] Logout';
}
