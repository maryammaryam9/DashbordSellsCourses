import { Component, OnInit } from '@angular/core';
import { ApiserviceService } from 'src/app/services/apiservice.service';
import { StorageService } from 'src/app/services/storage.service';
import Swal from 'sweetalert2';
import { environment } from 'src/environment/environment.prod';
import { ViewChild, ElementRef } from '@angular/core';
declare var bootstrap: any;

@Component({
  selector: 'app-check-in',
  templateUrl: './check-in.component.html',
  styleUrls: ['./check-in.component.scss'],
})
export class CheckInComponent {
  constructor(
    private service: ApiserviceService,
    private storage: StorageService
  ) {}
  @ViewChild('exampleModalRef') modalElement!: ElementRef;
  url = environment.url + 'uploads/';
  isLoading: boolean = true;
  iscreate: boolean = true;
  _id: any;
  searchItem: string = '';
  isActive: boolean = true;
  filteredActivityList: any = [];
  masterActivityList: any[] = [];
  isClear = false;
  dailyView: any = [];

  filterObj = {
    date: '',
    selectType: '',
  };

  SelectType = [
    { name: 'All', value: 'All' },
    { name: 'CheckIn', value: 'checkIn' },
    { name: 'CheckOut', value: 'checkOut' },
  ];
  Activity: any = {
    date: '',
    time: '',
    type: '',
    lat: 0,
    long: 0,
    address: '',
    status: 1, // 0,1
  };
  userList = [];
  filteredUserList: any = [];

  //  Functions
  ngOnInit() {
    this.getAllActivities();
    this.filterObj.selectType = this.SelectType[0].value;
    this.getAllUsers();
  }

  closeModal() {
    const modal = bootstrap.Modal.getInstance(this.modalElement.nativeElement);
    if (modal) {
      modal.hide();
    } else {
      new bootstrap.Modal(this.modalElement.nativeElement).hide();
    }
  }

  convertTo12Hour(time24: string): string {
    const [hour, minute] = time24.split(':').map(Number);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h = hour % 12 || 12;
    return `${h}:${minute.toString().padStart(2, '0')} ${ampm}`;
  }
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-based
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  getAllActivities() {
    this.service.getActivity().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.masterActivityList = res['data'];
        console.log(
          this.masterActivityList,
          'here is the get masterActivityList'
        );
        this.filteredActivityList = this.masterActivityList.filter(
          (el) => el.status == '1'
        ); // Filter active users by default
        console.log(
          this.filteredActivityList,
          ' this is filtered ActivityList'
        );
      } else {
        Swal.fire(res.message);
      }
    });
  }

  getAllUsers() {
    this.service.getUser().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.userList = res['data'];
        this.filteredUserList = this.userList.filter(
          (el: any) => el.status == '1'
        ); // Filter active users by default
        console.log(this.filteredUserList, ' this is filtered userList');
      } else {
        Swal.fire(res.message);
      }
    });
  }

  addActivity() {
    this.iscreate = true;
    this.Activity = {
      date: '',
      time: '',
      type: '',
      lat: 0,
      long: 0,
      address: '',
      userId: '',
      status: 1,
    };
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  createAcitivity() {
    if (this.iscreate) {
      console.log(this.Activity, ' this is Create ');
      if (
        this.Activity.date != '' &&
        this.Activity.time != '' &&
        this.Activity.type != ''
      ) {
        this.service.activityCreates(this.Activity).subscribe((res) => {
          console.log(res, 'here is the response of the create Activity');
          this.isLoading = false;
          if (res['message'] == 'success') {
            this.closeModal();
            this.resetform();
            Swal.fire('Added successfully'), this.getAllActivities();
          } else {
            Swal.fire('Email Already exist');
          }
        });
      } else {
        Swal.fire('Form is invalid');
      }
    } else {
      console.log(' this is update user');

      console.log(this.Activity, ' this is user update ');
      if (
        this.Activity.date != '' &&
        this.Activity.time != '' &&
        this.Activity.type != ''
      ) {
        this.service
          .updateActivity(this._id, this.Activity)
          .subscribe((res: any) => {
            console.log(res, ' this is update res');
            this.isLoading = false;
            if (res.status == 1) {
              this.closeModal();
              this.getAllActivities();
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
    this.Activity = {
      date: '',
      time: '',
      type: '',
      lat: 0,
      long: 0,
      address: '',
      userId: '',
      status: 1,
    };
  }

  ActivityUpdate(item: any) {
    this.iscreate = false;
    console.log('mai update hu');

    let data = JSON.parse(JSON.stringify(item));
    console.log(data, 'this is item +++');

    this.Activity = data;
    this._id = data._id;
    this.Activity.userId = data.userId._id;

    // Fix date format: "2025-7-7" ➝ "2025-07-07"
    const parts = data.date.split('-');
    const year = parts[0];
    const month = parts[1].padStart(2, '0');
    const day = parts[2].padStart(2, '0');
    this.Activity.date = `${year}-${month}-${day}`;
  }

  deleteActivity(item: any) {
    console.log(item, ' this is delete id ++++++++++++');
    let deleteActivity = {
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
          .updateActivity(item._id, deleteActivity)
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

  //  google map
  redirectToMap(lat: number, long: number) {
    const googleMapUrl = `https://www.google.com/maps?q=${lat},${long}`;
    window.open(googleMapUrl, '_blank');
  }

  Filter() {
    console.log(this.filterObj, 'this is obj');
    this.isClear = true;
    const selectedDate = this.filterObj.date;
    const selectedType = this.filterObj.selectType;
    const statusFilter = this.isActive ? '1' : '0';

    this.filteredActivityList = this.masterActivityList.filter((el: any) => {
      const elDate = new Date(el.date).toISOString().split('T')[0];
      const matchStatus = el.status === statusFilter;
      const matchDate = !selectedDate || elDate === selectedDate;
      const matchType = selectedType === 'All' || el.type === selectedType;

      return matchStatus && matchDate && matchType;
    });

    console.log(this.filteredActivityList, 'Filtered List');
  }

  ClearFilter() {
    this.isClear = false;
    (this.filterObj.date = ''),
      (this.filterObj.selectType = this.SelectType[0].value);
    const statusFilter = this.isActive ? '1' : '0';
    this.filteredActivityList = this.masterActivityList.filter(
      (el: any) => el.status === statusFilter
    );
    console.log(this.filteredActivityList, 'Restored data based on status');
  }
}
