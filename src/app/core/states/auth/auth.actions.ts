import { createAction, props } from '@ngrx/store';
import { responseFormLogin } from '../../models/auth.model';

export const login = createAction(
  '[Auth] Login',
  props<{ email: string; password: string }>()
);

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ user: responseFormLogin }>()
);

export const logout = createAction('[Auth] Logout');
