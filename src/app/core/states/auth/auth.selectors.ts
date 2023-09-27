import { createFeatureSelector, createSelector } from '@ngrx/store';
import { responseFormLogin } from '../../models/auth.model';

export const selectAuthState = createFeatureSelector<responseFormLogin>('auth');

export const selectIsAuthenticated = createSelector(
  selectAuthState,
  (state) => state.isAuthenticated
);

export const selectUserInfo = createSelector(
  selectAuthState,
  (state) => ({
    username: state.username,
    lastname: state.lastname,
    accessRole: state.accessRol
  })
);
