import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { ApiserviceService } from "../../services/apiservice.service";
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginGuard implements CanActivate {
  constructor(private apiserv: ApiserviceService, public _router: Router) {
  }
  canActivate(): boolean {
    if (localStorage.getItem('token')) {
      this._router.navigate(['/dashboard'])
      return false;
    } else {
      return true;
    }
  }
}
