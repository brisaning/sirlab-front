import { State, Action, StateContext, Selector } from '@ngxs/store';
import { reponseAuth as AuthStateModel } from '../../core/models/auth.model';
import { LoginAction, LogoutAction, UpdateAccessRolAction, UpdateActivateAction } from './auth.actions';

@State({
  name: 'auths',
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

  @Action(UpdateAccessRolAction)
  updateAccessRol({ patchState }: StateContext<AuthStateModel>, { rols }: UpdateAccessRolAction) {
    patchState({ rols });
  }

  @Action(UpdateActivateAction)
  updateActive({ patchState }: StateContext<AuthStateModel>, { activo }: UpdateActivateAction) {
    patchState({ activo });
  }
}
