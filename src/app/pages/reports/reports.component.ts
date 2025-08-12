import { Component, OnInit } from '@angular/core';
import { ApiserviceService } from 'src/app/services/apiservice.service';
import { StorageService } from 'src/app/services/storage.service';
import Swal from 'sweetalert2';
import { environment } from 'src/environment/environment.prod';
import { ViewChild, ElementRef } from '@angular/core';
declare var bootstrap: any;

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss'],
})
export class ReportsComponent {
  constructor(
    private service: ApiserviceService,
    private storage: StorageService
  ) {}
  @ViewChild('exampleModalRef') modalElement!: ElementRef;
  range: { start: Date | null; end: Date | null } = { start: null, end: null };
  url = environment.url + 'uploads/';
  isLoading: boolean = false;
  iscreate: boolean = true;
  _id: any;
  searchItem: string = '';
  isActive: boolean = true;
  filteredActivityList: any = [];
  masterActivityList: any[] = [];
  isClear = false;
  dailyView: any = [];

  filterObj = {
    month: '',
    year: '',
    selectType: '',
  };

  SelectType = [
    { name: 'All', value: 'All' },
    { name: 'CheckIn', value: 'checkIn' },
    { name: 'CheckOut', value: 'checkOut' },
  ];

  status = [
    { name: 'Active', value: 1 },
    { name: 'Inactive', value: 0 },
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

  YearList: { name: string; value: string }[] = [];
  monthList: { name: string; value: string }[] = [];
  totalCheckIn: number = 0;
  totalCheckOut: number = 0;

  loadYearsOnClick() {
    if (this.YearList.length === 0) {
      const currentYear = new Date().getFullYear();

      for (let year = 2025; year <= 2125; year++) {
        this.YearList.push({ name: year.toString(), value: year.toString() });
      }

      if (!this.filterObj.year) {
        this.filterObj.year = currentYear.toString();
      }
    }
  }

  SelectMonth() {
    if (this.monthList.length === 0) {
      const months = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ];

      months.forEach((name, index) => {
        const value = (index + 1).toString().padStart(2, '0'); // "01" to "12"
        this.monthList.push({ name, value });
      });

      if (!this.filterObj.month) {
        const currentMonth = (new Date().getMonth() + 1)
          .toString()
          .padStart(2, '0');
        this.filterObj.month = currentMonth;
      }
    }
  }

  //  Functions
  ngOnInit() {
    this.filterObj.year = this.YearList[0].value;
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
        this.isActive = true;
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

  isValidEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  //  google map
  redirectToMap(lat: number, long: number) {
    const googleMapUrl = `https://www.google.com/maps?q=${lat},${long}`;
    window.open(googleMapUrl, '_blank');
  }

  Filter() {
    console.log(this.filterObj, 'this is obj');
    this.getReports(this.filterObj);
    this.isClear = true;
  }

  getReports(item: any) {
    this.isLoading = true;
    console.log(item, ' this is item ');
    this.service.getReport(item).subscribe((res: any) => {
      console.log(res, ' this is report res');
      this.isLoading = false;

      if (res['status'] == 1) {
        this.masterActivityList = res['data'];
        this.filteredActivityList = this.masterActivityList;

        // Count CheckIn and CheckOut
        this.totalCheckIn = this.masterActivityList.filter(
          (el: any) => el.type === 'checkIn'
        ).length;

        this.totalCheckOut = this.masterActivityList.filter(
          (el: any) => el.type === 'checkOut'
        ).length;

        console.log(' CheckIn:', this.totalCheckIn);
        console.log(' CheckOut:', this.totalCheckOut);
      } else {
        Swal.fire(res.message);
      }
    });
  }

  ClearFilter() {
    this.isClear = false;
    (this.filterObj.month = ''),
      (this.filterObj.year = ''),
      (this.filterObj.selectType = '');
    this.filteredActivityList = this.masterActivityList = [];
    this.totalCheckIn = 0;
    this.totalCheckOut = 0;
    console.log(this.filteredActivityList, 'clear data ');
  }
}
