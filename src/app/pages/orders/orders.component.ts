import { Component, OnInit } from '@angular/core';
import { ApiserviceService } from 'src/app/services/apiservice.service';
import { StorageService } from 'src/app/services/storage.service';
import Swal from 'sweetalert2';
import { environment } from 'src/environment/environment.prod';
import { ViewChild, ElementRef } from '@angular/core';
declare var bootstrap: any;
@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent {
  ngOnInit() {
    this.getAllOrders();


  }
  @ViewChild('exampleModalRef') modalElement!: ElementRef;
  constructor(
    private service: ApiserviceService,
    private storage: StorageService
  ) { }

  url = environment.url + 'uploads/';
  isLoading: boolean = true;
  orderList: any = [];
  masterOrderList: any = [];
  searchItem: string = '';
  productList: any = [];
  _id: any;
  order = {
    status: ''
  }
  resetform() {
    this.order = {
      status: ''
    }
  }
  getAllOrders() {
    this.service.getOrders().subscribe((res: any) => {
      console.log(res, " this is res")
      this.isLoading = false;
      if (res) {
        //   ab yaha 0 1 2 waly aye gy 0 means pending 1 means approved 2 means
        this.masterOrderList = res['data'];
        console.log(this.masterOrderList, 'here is the get masterorderList');
        // this.orderList = this.masterOrderList.filter((el: any) => el.status == '1'); // Filter active users by default
        this.masterOrderList = res['data'].filter((order: any) => order.status !== '-1');

        this.orderList = this.masterOrderList
        console.log(this.orderList, ' this is filtered orderlist');
      } else {
        Swal.fire(res.message);
      }
    });
  }



  updateOrder(item: any) {

    console.log(' mai  upadet hu ');
    let data = JSON.parse(JSON.stringify(item));
    console.log(data, ' this is item +++');
    this.order = data;
    this._id = data._id


  }
  saveOrder() {
    if (
      this.order.status !== '') {
      this.service
        .updateOrder(this._id, this.order)
        .subscribe((res: any) => {
          console.log(res, ' this is update res');
          this.isLoading = false;
          if (res.status == 1) {
            this.closeModal();
            this.getAllOrders();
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

  closeModal() {
    const modal = bootstrap.Modal.getInstance(this.modalElement.nativeElement);
    if (modal) {
      modal.hide();
    } else {
      new bootstrap.Modal(this.modalElement.nativeElement).hide();
    }
  }



  filteredOrders() {
    if (!this.searchItem) {
      return this.orderList;
    }

    const searchTerm = this.searchItem.toLowerCase();

    return this.orderList.filter((el: any) =>
      el.name?.toLowerCase().includes(searchTerm) ||
      el.qty?.toString().toLowerCase().includes(searchTerm) ||
      el.price?.toString().toLowerCase().includes(searchTerm) ||
      el.catId?.name?.toLowerCase().includes(searchTerm) ||
      el.userId?.name?.toLowerCase().includes(searchTerm) ||
      el.productId?.name?.toLowerCase().includes(searchTerm)
    );
  }



  deleteOrder(id: any) {
    console.log(id, ' this is delete id ++++++++++++');
    let DeleteOrder = {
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
          .updateOrder(id._id, DeleteOrder)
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



  openProduct(item: any) {
    this.productList = item.courseId


  }


}
