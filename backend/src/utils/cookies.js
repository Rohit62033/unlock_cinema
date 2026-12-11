
const isProduction = process.env.NODE_ENV === "production";

const authCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
};

export const setAuthCookies = (
  res,
  accessToken,
  refreshToken
) => {
  res.cookie("accessToken", accessToken, {
    ...authCookieOptions,
    maxAge: 15 * 60 * 100000, // 1500 minutes
  });

  res.cookie("refreshToken", refreshToken, {
    ...authCookieOptions,
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

export const clearAuthCookies = (res) => {
  res.clearCookie("accessToken", authCookieOptions);
  res.clearCookie("refreshToken", authCookieOptions);
};

export const setCityCookie = (res, city) => {
  res.cookie("city", city, {
    httpOnly: false,
    secure: isProduction,
    sameSite: "lax",
    maxAge: 365 * 24 * 60 * 60 * 1000,
  });
};
