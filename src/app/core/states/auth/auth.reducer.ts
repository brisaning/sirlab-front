import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';
import { responseFormLogin } from '../../models/auth.model';

const initialState: responseFormLogin = {
  token: null,
  username: null,
  lastname: null,
  accessRol: null,
  isAuthenticated: false
};

export const authReducer = createReducer(
  initialState,
  on(AuthActions.loginSuccess, (state, { user }) => ({
    ...state,
    token: user.token,
    username: user.username,
    lastname: user.lastname,
    accessRole: user.accessRol,
    isAuthenticated: true
  })),
  on(AuthActions.logout, (state) => ({
    ...state,
    token: null,
    username: null,
    lastname: null,
    accessRole: null,
    isAuthenticated: false
  }))
);
