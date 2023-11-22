import { State, Action, StateContext, Selector } from '@ngxs/store';
import { responseFormLogin as AuthStateModel } from '../../core/models/auth.model';
import { LoginAction, LogoutAction, UpdateAccessRolAction, UpdateActivateAction } from './auth.actions';

@State({
  name: 'auths',
  defaults: {
    firstName:  null,
    username:  null,
    lastname:  null,
    accessRol:  null,
    isSuccess: null,
    messages:  null,
    idUser: null,
    active: null,
  }
})
export class authsState {
  @Selector()
  static getauths(state: AuthStateModel) { return state; }

  // Añade un nuevo auth al estado
  @Action(LoginAction)
  add({ setState }: StateContext<AuthStateModel>, { payload }: LoginAction) {
    setState(payload)
  }


  // Elimina un auth del estado
  @Action(LogoutAction)
  remove({ setState }: StateContext<AuthStateModel>, { payload }: LogoutAction) {
    setState(payload);
  }

  @Action(UpdateActivateAction)
  updateAccessRol({ patchState }: StateContext<AuthStateModel>, { accessRol }: UpdateAccessRolAction) {
    patchState({ accessRol });
  }
}
