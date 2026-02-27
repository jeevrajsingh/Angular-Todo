import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from './auth-service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem('accessToken');
  let modifiesreq = req;
  let toster = inject(ToastrService)
  let authservice = inject(AuthService)
  if (token) {
    modifiesreq = req.clone({
      setHeaders: {
        Authorization: `Bearer${token}`
      }
    })
  }

  return next(modifiesreq).pipe(
    catchError((error) => {
      if (error.status === 401) {
        toster.error('Token expired')

        return authservice.RefreshToken().pipe(
          switchMap((res: any) => {
            const newReq = req.clone({
              setHeaders: {
                Authorization: `Bearer ${res.accessToken}`
              }
            })

            return next(newReq);
          })
        )

      }
      return throwError(() => error)
    })

  )

};
// 