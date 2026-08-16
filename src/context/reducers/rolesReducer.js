import { ACTIONS } from '../actions.js';

export function rolesReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_ROLES:
      return action.payload;

    case ACTIONS.ADD_ROLE:
      return [...state, action.payload].sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));

    case ACTIONS.UPDATE_ROLE:
      return state
        .map((role) => (role.id === action.payload.id ? { ...role, ...action.payload } : role))
        .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));

    case ACTIONS.DELETE_ROLE:
      return state.filter((role) => role.id !== action.payload);

    default:
      return state;
  }
}
