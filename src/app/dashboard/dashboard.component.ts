import { Component } from '@angular/core';
import { ApiserviceService } from '../services/apiservice.service';
import { StorageService } from '../services/storage.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  constructor(
    private service: ApiserviceService,
    private storage: StorageService
  ) { }

  ngOnInit() {
    this.getAllAdmin();
    this.getAllUsers();
    this.getAllProducts();
    this.getAllCategories();
    this.getAllOrders();

  }
  isLoading = true;

  masteradminList: any = [];
  ActiveAdmin: any = [];
  ActiveUsers: any = [];
  masterUsers: any = [];
  productList: any = [];
  masterProducts: any = [];
  CategoryList: any = [];
  masterCategoryList: any = [];
  orderList: any = [];
  masterOrderList: any = [];
  superAdmins = 0;
  instructures = 0;


  getAllAdmin() {
    this.service.getCount().subscribe((res: any) => {
      console.log(res, " this is res");
      this.isLoading = false;

      if (res['status'] == 1) {
        this.superAdmins = res.data.superAdmins;
        this.instructures = res.data.instructures
      } else {
        Swal.fire(res.message);
      }
    });
  }



  getAllUsers() {
    this.service.getUser().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.masterUsers = res['data'];
        console.log(this.masterUsers, 'here is the get Users');
        this.ActiveUsers = this.masterUsers.filter((el: any) => el.status == '1'); // Filter active users by default
        console.log(this.ActiveUsers, ' this is filtered Users list');
      } else {
        Swal.fire(res.message);
      }
    });
  }




  getAllProducts() {
    this.service.getProduct().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.masterProducts = res['data'];
        console.log(this.masterProducts, 'here is the masterproduct list');
        this.productList = this.masterProducts.filter((el: any) => el.status == "1"); // Filter active  by default
        console.log(this.productList, " this is filtered product list")
      } else {
        Swal.fire(res.message);
      }
    }
    )
  }


  getAllCategories() {
    this.service.getCategory().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.masterCategoryList = res['data'];
        console.log(this.masterCategoryList, 'here is the mastercategories list');
        this.CategoryList = this.masterCategoryList.filter((el: any) => el.status == "1"); // Filter active  by default
        console.log(this.CategoryList, " this is filtered categorylist ")
      } else {
        Swal.fire(res.message);
      }
    }
    )
  }


  getAllOrders() {
    this.service.getOrders().subscribe((res: any) => {
      this.isLoading = false;
      if (res) {
        this.masterOrderList = res['data'];
        console.log(this.masterOrderList, 'here is the masterOrderList list');
        this.orderList = this.masterOrderList.filter((el: any) => el.status !== "-1"); // Filter active  by default
        console.log(this.orderList, " this is filtered masterOrderList ")
      } else {
        Swal.fire(res.message);
      }
    }
    )
  }

}
