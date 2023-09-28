import { Selector, createSelector } from '@ngxs/store';
import { AuthState } from './auth.state';

export class AuthSelectors {
  @Selector([AuthState])
  static isAuthenticated(state: AuthState) {
    return state.login;
  }

  @Selector([AuthSelectors.isAuthenticated])
  static isLoggedIn(state: boolean) {
    return state;
  }
}
