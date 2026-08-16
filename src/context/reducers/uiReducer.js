import { ACTIONS } from '../actions.js';

export function uiReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };

    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };

    case ACTIONS.SET_SELECTED_ROLE:
      return { ...state, selectedRoleId: action.payload };

    case ACTIONS.SET_SELECTED_PROJECT:
      return { ...state, selectedProjectId: action.payload };

    case ACTIONS.SET_ACTIVE_TASK:
      return { ...state, activeTaskId: action.payload };

    case ACTIONS.SET_VIEW:
      return { ...state, view: action.payload };

    case ACTIONS.SET_THEME:
      return { ...state, theme: action.payload };

    default:
      return state;
  }
}
