import { State, Action, StateContext, Selector } from '@ngxs/store';
import { responseFormLogin as AuthStateModel } from '../core/models/auth.model';
import { LoginAction, LogoutAction } from './auth.actions';

@State({
  name: 'auths',
  defaults: {
    auths: []
  }
})
export class authsState {
  @Selector()
  static getauths(state: AuthStateModel) { return state; }

  // Añade un nuevo auth al estado
  @Action(LoginAction)
  add({ getState, setState }: StateContext<AuthStateModel>, { payload }: LoginAction) {
    const state = getState();
    setState(payload)
  }


  // Elimina un auth del estado
  @Action(LogoutAction)
  remove({ getState, setState }: StateContext<AuthStateModel>, { payload }: LogoutAction) {
    const state = getState();

  }
}
