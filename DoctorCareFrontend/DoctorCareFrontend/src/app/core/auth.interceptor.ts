import { HttpInterceptorFn } from '@angular/common/http';
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const raw = localStorage.getItem('doctorcare_user');
  if (!raw) return next(req);
  try {
    const token = (JSON.parse(raw) as { token?: string }).token;
    return next(token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req);
  } catch { return next(req); }
};
