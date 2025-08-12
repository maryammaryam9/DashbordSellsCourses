import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ApiserviceService } from '../services/apiservice.service';
@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  constructor(private service: ApiserviceService, private router: Router) {}
  ngOnInit() {}

  //   All Variables
  isLoading = false;

  //  Objects

  admin = {
    email: '',
    password: '',
    status: 1
  };

  //  Functions

  isValidEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  login() {
    if (this.admin.email.trim() !== '' && this.admin.password.trim() !== '') {
      if (!this.isValidEmail(this.admin.email)) {
        Swal.fire('Please enter a valid email address.');
        return;
      }
      this.isLoading = true;
      this.service.adminLogin(this.admin).subscribe((res) => {
        this.isLoading = false;
        console.log(res, 'response of the login api abc');
        if (res['message'] == 'success') {
          (this.admin.email = ''),
            (this.admin.password = ''),
            localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.data));
          // console.log(res.data.type, ' here is the type of user-=-===--=-==--=-=-=--==-=-==-=--===-==-=');
          this.router.navigate(['/dashboard']);
          Swal.fire('LOG IN SUCCESSFULLY');
        } else {
          Swal.fire('Account Not Found');
        }
      });
    } else {
      Swal.fire('Form is invalid');
    }
  }
}
