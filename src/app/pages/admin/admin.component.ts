import { Component, OnInit } from '@angular/core';
import { ApiserviceService } from 'src/app/services/apiservice.service';
import { StorageService } from 'src/app/services/storage.service';
import Swal from 'sweetalert2';
import { ViewChild, ElementRef } from '@angular/core';
declare var bootstrap: any;
import { environment } from 'src/environment/environment.prod';
@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss'],
})
export class AdminComponent implements OnInit {
  constructor(
    private service: ApiserviceService,
    private storage: StorageService,
  ) { }
  @ViewChild('exampleModalRef') modalElement!: ElementRef;
  url = environment.url + "uploads/";
  isLoading: boolean = true;
  iscreate: boolean = true;
  _id: any
  searchAdmins: string = '';
  isActiveAdmin: boolean = true;
  filteredAdminList: any = [];
  adminList: any[] = [];
  isSuperAdmin: boolean = false;
  status = [
    { name: 'Active', value: 1 },
    { name: 'Inactive', value: 0 },
  ];
  admin: any = {
    name: '',
    email: '',
    password: '',
    image: '',
    isSuper: false,
    status: '1'
  }


  //  Functions
  ngOnInit() {
    this.getAllAdmin();
    let userString = localStorage.getItem('user');
    console.log(userString, " this is user ");
    if (userString) {
      let user = JSON.parse(userString);
      console.log(user, "this is parsed user");

      if (user.isSuper) {
        this.isSuperAdmin = true;
      }
    }

  }

  getAllAdmin() {
    this.service.getAdmin().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.adminList = res['data'];
        this.isActiveAdmin = true;
        console.log(this.adminList, 'here is the get admins');
        this.filteredAdminList = this.adminList.filter(admin => admin.status == "1"); // Filter active users by default
        console.log(this.filteredAdminList, " this is filtered admin list")
      } else {
        Swal.fire(res.message);
      }
    }
    )
  }

  addAdminscreen() {
    this.iscreate = true;
    this.admin = {
      name: '',
      email: '',
      password: '',
      image: '',
      isSuper: false,
      status: '1'
    }
  }


  closeModal() {
    const modal = bootstrap.Modal.getInstance(this.modalElement.nativeElement);
    if (modal) {
      modal.hide();
    } else {
      new bootstrap.Modal(this.modalElement.nativeElement).hide();
    }
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  createAdmin() {
    if (this.iscreate) {
      console.log(this.admin, " this is Create ");
      if (this.admin.name != '' && this.admin.email != '' && this.admin.password != '') {
        if (!this.isValidEmail(this.admin.email)) {
          Swal.fire("Please enter a valid email address.");
          return;
        }
        this.service.adminCreates(this.admin).subscribe(res => {
          console.log(res, 'here is the response of the create admin');
          this.isLoading = false;
          if (res['message'] == 'success') {
            this.closeModal();
            this.resetform();
            Swal.fire('Added successfully'),
              this.getAllAdmin()
          } else {
            Swal.fire('Email Already exist')
          }
        }
        )
      } else {
        Swal.fire('Form is invalid')
      }
    } else {
      console.log(" this is update admin")
      if (this.admin.password == '') {
        delete this.admin.password
      }
      console.log(this.admin, " this is admin update ")
      if (this.admin.name != '' && this.admin.email != '' && this.admin.code != '' && this.admin.phone != '') {

        this.service.updateAdmin(this._id, this.admin).subscribe((res: any) => {
          console.log(res, " this is update res");
          this.isLoading = false;
          if (res.status == 1) {
            this.closeModal();
            this.getAllAdmin();
            this.resetform();
            Swal.fire('Updated Successfully');
          } else {
            Swal.fire(res.message)
          }
        });
      } else {
        Swal.fire('Form is invalid')
      }
    }
  }


  resetform() {
    console.log(" mai hu cross wal abtn mai ander aya  hu ")
    this.iscreate = false
    console.log(this.iscreate, "  is create status")
    this.admin = {
      name: '',
      email: '',
      password: '',
      image: '',
      status: '1'
    }

  }
  updateAdmin(item: any) {
    this.iscreate = false;
    console.log(" mai  upadet hu ")
    let data = JSON.parse(JSON.stringify(item));
    console.log(data, " this is item +++");
    this.admin = data
    this.admin.password = ''
    this._id = item._id
  }



  deleteAdmin(item: any) {
    console.log(item, " this is delete id ++++++++++++");
    let DeleteAdmin = {
      _id: item._id,
      status: "-1"
    }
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
        return this.service.updateAdmin(item._id, DeleteAdmin).subscribe((data: any) => {
          console.log(data);
          this.isLoading = false;
          this.ngOnInit()
        })
      },
      allowOutsideClick: () => !Swal.isLoading(),
    }).then((result) => {
      console.log(result, " this is res")
      if (result.value) {
        console.log(result.value);
        Swal.fire('Deleted!', 'Your file has been deleted.', 'success')
      } else {
        Swal.fire('Cancelled!', 'Your file has been save.', 'error')
      }
    })
  }



  ActiveAdmin() {
    this.isActiveAdmin = true;
    this.filteredAdminList = this.adminList.filter(user => user.status == "1");
    console.log(" mai active admins hai");
    console.log(this.filteredAdminList, " this is active admins")
  }
  InActiveAdmin() {
    this.isActiveAdmin = false;
    this.filteredAdminList = this.adminList.filter(user => user.status == "0");
    console.log(" mai Inactive admins hai")
  }

  filteredAdmins() {
    if (!this.searchAdmins) {
      return this.filteredAdminList;
    }
    const searchTerm = this.searchAdmins.toLowerCase();
    return this.filteredAdminList.filter((admin: any) =>
      admin.name?.toLowerCase().includes(searchTerm) ||
      admin.email?.toLowerCase().includes(searchTerm) ||
      admin.phone?.toLowerCase().includes(searchTerm)
    );
  }

  addImage() {
    document.getElementById('addImage')!.click();

    console.log(" i am img upload btn i am working ++++++");
  }
  upload(event: any) {
    const file: File = event.target.files[0]
    const formData = new FormData()
    formData.append('fileSource', file)
    console.log(formData);
    console.log(file)
    this.storage.upload(formData).subscribe((res: any) => {
      this.isLoading = false;
      if (res.status == 1) {
        this.admin.image = res['fileName']
      } else {
        Swal.fire(res.message);
      }
    });
  }









}
