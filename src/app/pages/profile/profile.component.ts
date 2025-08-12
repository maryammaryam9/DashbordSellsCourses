import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiserviceService } from 'src/app/services/apiservice.service';
import { StorageService } from 'src/app/services/storage.service';
import Swal from 'sweetalert2';
import { environment } from 'src/environment/environment.prod';
import { ViewChild, ElementRef } from '@angular/core';
declare var bootstrap: any;
interface User {
  firstName: string;
  lastName: string;
  [key: string]: any;
}

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  user: any;
  @ViewChild('exampleModalRef') modalElement!: ElementRef;
  url = environment.url + 'uploads/';
  constructor(
    private router: Router,
    private service: ApiserviceService,
    private storage: StorageService
  ) {}

  ngOnInit() {
    const localUser = localStorage.getItem('user');
    if (localUser) {
      this.user = JSON.parse(localUser);
      console.log(this.user, 'here is the local storage user');
      console.log(this.user.firstName, 'this is first name');
      console.log(this.user.lastName, 'this is last name');
    }
  }

  isLoading: boolean = true;

  profile: any = {
    name: '',
    email: '',
    password: '',
    image: '',
    status: '1',
  };

  resetform() {
    this.profile = {
      name: '',
      email: '',
      password: '',
      image: '',
      status: '1',
    };
  }

  closeModal() {
    const modal = bootstrap.Modal.getInstance(this.modalElement.nativeElement);
    if (modal) {
      modal.hide();
    } else {
      new bootstrap.Modal(this.modalElement.nativeElement).hide();
    }
  }

  edit() {
    console.log('Updated Profile:', this.profile);
    // Call backend API here to save updated profile
    this.profile.name = this.user.name;
    this.profile.email = this.user.email;
    this.profile.image = this.user.image;
    (this.profile.password = ''), (this.profile._id = this.user._id);
  }

  updateAdmin() {
    console.log(this.profile);
    if (this.profile.password == '') {
      delete this.profile.password;
    }
    console.log(this.profile);
    if (this.profile.username != '' && this.profile.email != '') {
      this.service
        .updateAdmin(this.profile._id, this.profile)
        .subscribe((res: any) => {
          console.log(res);
          localStorage.setItem('user', JSON.stringify(res.data));
          if (res.status == 1) {
            this.closeModal(); //  Close the modal
            this.ngOnInit();
            Swal.fire('Updated Successfully');
          } else {
            Swal.fire(res.message);
          }
        });
    } else {
      Swal.fire('Form is invalid');
    }
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
    Swal.fire('Logout Successfully');
  }

  addImage() {
    document.getElementById('addImage')!.click();
    console.log('I am img upload btn and I am working ++++++');
  }

  upload(event: any) {
    const file: File = event.target.files[0];
    const formData = new FormData();
    formData.append('fileSource', file);

    this.storage.upload(formData).subscribe((res: any) => {
      this.isLoading = false;
      if (res.status == 1) {
        this.profile.image = res['fileName'];
      } else {
        Swal.fire(res.message);
      }
    });
  }
}
