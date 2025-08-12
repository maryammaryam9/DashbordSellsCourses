import { Component, OnInit } from '@angular/core';
import { ApiserviceService } from 'src/app/services/apiservice.service';
import { StorageService } from 'src/app/services/storage.service';
import Swal from 'sweetalert2';
import { environment } from 'src/environment/environment.prod';
import { ViewChild, ElementRef } from '@angular/core';
declare var bootstrap: any;
@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss'],
})
export class UserComponent {
  @ViewChild('exampleModalRef') modalElement!: ElementRef;
  constructor(
    private service: ApiserviceService,
    private storage: StorageService
  ) {}
  url = environment.url + 'uploads/';
  isLoading: boolean = true;
  iscreate: boolean = true;
  searchItem: string = '';
  isActiveUser: boolean = true;
  filteredUserList: any = [];
  _id = '';
  isSuperAdmin: boolean = false;
  userList: any[] = [];

  status = [
    { name: 'Active', value: 1 },
    { name: 'Inactive', value: 0 },
  ];

  user: any = {
    name: '',
    email: '',
    phone: '',
    username: '',
    password: '',
    lat: 0,
    long: 0,
    address: '',
    status: 1,
    image: '',
  };

  //  Functions
  ngOnInit() {
    this.getAllUsers();
    let userString = localStorage.getItem('user');
    console.log(userString, ' this is user ');

    if (userString) {
      let user = JSON.parse(userString); // convert string to object
      this.isSuperAdmin = user.isSuper === true;
      console.log(this.isSuperAdmin, 'this is isSuperAdmin');
    }
  }

  getAllUsers() {
    this.service.getUser().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.userList = res['data'];
        this.isActiveUser = true;
        console.log(this.userList, 'here is the get users');
        this.filteredUserList = this.userList.filter((el) => el.status == '1'); // Filter active users by default
        console.log(this.filteredUserList, ' this is filtered userList');
      } else {
        Swal.fire(res.message);
      }
    });
  }

  addUser() {
    this.iscreate = true;
    this.user = {
      name: '',
      email: '',
      phone: '',
      username: '',
      password: '',
      lat: 0,
      long: 0,
      address: '',
      status: 1,
      image: '',
    };
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  closeModal() {
    const modal = bootstrap.Modal.getInstance(this.modalElement.nativeElement);
    if (modal) {
      modal.hide();
    } else {
      new bootstrap.Modal(this.modalElement.nativeElement).hide();
    }
  }

  createUser() {
    if (this.iscreate) {
      console.log(this.user, ' this is Create ');
      if (
        this.user.name != '' &&
        this.user.email != '' &&
        this.user.password != ''
      ) {
        if (!this.isValidEmail(this.user.email)) {
          Swal.fire('Please enter a valid email address.');
          return;
        }
        this.service.userCreates(this.user).subscribe((res) => {
          console.log(res, 'here is the response of the create user');
          this.isLoading = false;
          if (res['message'] == 'success') {
            const modalInstance = bootstrap.Modal.getInstance(
              this.modalElement.nativeElement
            );
            this.closeModal(); // 👈 Close the modal

            this.resetform();
            Swal.fire('Added successfully'), this.getAllUsers();
          } else {
            Swal.fire('Email Already exist');
          }
        });
      } else {
        Swal.fire('Form is invalid');
      }
    } else {
      console.log(' this is update user');
      if (this.user.password == '') {
        delete this.user.password;
      }
      console.log(this.user, ' this is user update ');
      if (this.user.name != '' && this.user.email != '') {
        this.service.updateUser(this._id, this.user).subscribe((res: any) => {
          console.log(res, ' this is update res');
          this.isLoading = false;
          if (res.status == 1) {
            this.closeModal(); // 👈 Close the modal
            this.getAllUsers();
            this.resetform();
            Swal.fire('Updated Successfully');
          } else {
            Swal.fire(res.message);
          }
        });
      } else {
        Swal.fire('Form is invalid');
      }
    }
  }

  resetform() {
    this.iscreate = false;
    this.user = {
      name: '',
      email: '',
      phone: '',
      username: '',
      password: '',
      lat: 0,
      long: 0,
      address: '',
      status: 1,
    };
  }
  userUpdate(item: any) {
    this.iscreate = false;
    console.log(' mai  upadet hu ');
    let data = JSON.parse(JSON.stringify(item));
    console.log(data, ' this is item +++');
    this.user = data;
    this.user.password = '';
    this._id = data._id;
  }

  deleteUser(id: any) {
    console.log(id, ' this is delete id ++++++++++++');
    let DeleteUser = {
      _id: id,
      status: '-1',
    };
    Swal.fire({
      title: 'Are Your Sure ? ',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
      showLoaderOnConfirm: true,
      preConfirm: () => {
        return this.service
          .updateUser(id._id, DeleteUser)
          .subscribe((data: any) => {
            console.log(data);
            this.isLoading = false;
            this.ngOnInit();
          });
      },
      allowOutsideClick: () => !Swal.isLoading(),
    }).then((result) => {
      console.log(result, ' this is res');
      if (result.value) {
        console.log(result.value);
        Swal.fire('Deleted!', 'Your file has been deleted.', 'success');
      } else {
        Swal.fire('Cancelled!', 'Your file has been save.', 'error');
      }
    });
  }

  ActiveUser() {
    this.isActiveUser = true;
    this.filteredUserList = this.userList.filter((user) => user.status == '1');
    console.log(' mai active users hai');
    console.log(this.filteredUserList, ' this is active users');
  }
  InActiveUsers() {
    this.isActiveUser = false;
    this.filteredUserList = this.userList.filter((user) => user.status == '0');
    console.log(' mai Inactive users hai');
  }

  filteredUsers() {
    if (!this.searchItem) {
      return this.filteredUserList;
    }
    const searchTerm = this.searchItem.toLowerCase();
    return this.filteredUserList.filter(
      (el: any) =>
        el.name.toLowerCase().includes(searchTerm) ||
        el.email.toLowerCase().includes(searchTerm) ||
        el.phone.toLowerCase().includes(searchTerm)
    );
  }
}
