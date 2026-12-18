export function successResponse(
  res,
  { statuscode = 200, message = 'Berhasil', data = null } = {}
) {
  return res.status(statuscode).json({
    statuscode,
    success: true,
    message,
    data,
  });
}

export function errorResponse(
  res,
  { statuscode = 400, message = 'Terjadi kesalahan', data = null } = {}
) {
  return res.status(statuscode).json({
    statuscode,
    success: false,
    message,
    data,
  });
}
