import { asyncHandler } from '../../../utils/asyncHandler.js';
import { successResponse } from '../../../utils/response.js';
import { loginUser, registerUser } from '../service/auth.service.js';

export const login = asyncHandler(async (req, res) => {
  const data = await loginUser(req.body);
  return successResponse(res, {
    statuscode: 200,
    message: 'Login berhasil',
    data,
  });
});

export const register = asyncHandler(async (req, res) => {
  const data = await registerUser(req.body);
  return successResponse(res, {
    statuscode: 200,
    message: 'Register berhasil',
    data,
  });
});
