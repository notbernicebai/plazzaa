import {
  addUserPreference,
  fetchBusiness,
  fetchUserPreferences,
  fetchUserProfile,
  login,
  register,
  removeUserPreference,
  updateUserProfile,
} from "../api";
import { createRequestHook } from "./create-request-hook";

export { useFiltersExplore } from "./filters-explore";

export const useLogin = createRequestHook(login);
export const useRegister = createRequestHook(register);
export const useUser = createRequestHook(fetchUserProfile);
export const useUpdateUser = createRequestHook(updateUserProfile);
export const useBusiness = createRequestHook(fetchBusiness);
export const usePreferences = createRequestHook(fetchUserPreferences);
export const useAddUserPreference = createRequestHook(addUserPreference);
export const useRemoveUserPreference = createRequestHook(removeUserPreference);
