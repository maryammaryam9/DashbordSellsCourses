import { Component, OnInit } from '@angular/core';
import { ApiserviceService } from 'src/app/services/apiservice.service';
import { StorageService } from 'src/app/services/storage.service';
import Swal from 'sweetalert2';
import { environment } from 'src/environment/environment.prod';
import { ViewChild, ElementRef } from '@angular/core';
declare var bootstrap: any;
@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss'],
})
export class CategoryComponent {
  constructor(
    private service: ApiserviceService,
    private storage: StorageService
  ) { }

  @ViewChild('exampleModalRef') modalElement!: ElementRef;
  url = environment.url + 'uploads/';
  isLoading: boolean = true;
  iscreate: boolean = true;
  _id: any;
  search: string = '';
  isActive: boolean = true;
  filteredCategoryList: any = [];
  masterCategories: any[] = [];
  status = [
    { name: 'Active', value: 1 },
    { name: 'Inactive', value: 0 },
  ];

  category: any = {
    name: '',
    desc: '',
    image: '',
    status: '1',
  };

  //  Functions
  ngOnInit() {
    this.getAllCategory();

  }

  getAllCategory() {
    this.service.getCategory().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.masterCategories = res['data'];
        this.isActive = true;
        console.log(this.masterCategories, 'here is the get masterCategories');
        this.filteredCategoryList = this.masterCategories.filter(
          (el) => el.status == '1'
        ); // Filter active users by default
        console.log(this.filteredCategoryList, ' this is filtered category list');
      } else {
        Swal.fire(res.message);
      }
    });
  }

  addscreen() {
    this.iscreate = true;
    this.category = {
      name: '',
      desc: '',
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


  createCategory() {
    if (this.iscreate) {
      console.log(this.category, ' this is Create ');
      if (this.category.name != '' && this.category.image != '') {
        this.service.categoryCreate(this.category).subscribe((res) => {
          console.log(res, 'here is the response of the create category');
          this.isLoading = false;
          if (res['message'] == 'success') {
            this.closeModal();
            this.resetform();
            Swal.fire('Added successfully'), this.getAllCategory();
          } else {
            Swal.fire(res.message);
          }
        });
      } else {
        Swal.fire('Form is invalid');
      }
    } else {
      console.log(' this is update Category');

      console.log(this.category, ' this is  category update ');
      if (this.category.name != '' && this.category.image != '') {
        this.service
          .categoryUpdate(this._id, this.category)
          .subscribe((res: any) => {
            console.log(res, ' this is update res');
            this.isLoading = false;
            if (res.status == 1) {
              this.closeModal();
              this.getAllCategory();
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
    console.log(' mai hu cross wal abtn mai ander aya  hu ');
    this.iscreate = false;
    console.log(this.iscreate, '  is create status');
    this.category = {
      name: '',
      desc: '',
      image: '',
      status: '1',
    };
  }
  updateCategory(item: any) {
    this.iscreate = false;
    console.log(' mai  upadet hu ');
    let data = JSON.parse(JSON.stringify(item));
    console.log(data, ' this is item +++');
    this.category = data;
    this._id = item._id;
  }

  deleteCategory(item: any) {
    console.log(item, ' this is delete id ++++++++++++');
    let deleteData = {
      _id: item._id,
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
          .categoryUpdate(item._id, deleteData)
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

  Active() {
    this.isActive = true;
    this.filteredCategoryList = this.masterCategories.filter(
      (el) => el.status == '1'
    );
    console.log(' mai active admins hai');
    console.log(
      this.filteredCategoryList,
      ' this is active filteredCategoryList'
    );
  }
  InActive() {
    this.isActive = false;
    this.filteredCategoryList = this.masterCategories.filter(
      (el) => el.status == '0'
    );
    console.log(' mai Inactive admins hai');
  }

  filteredCategory() {
    if (!this.search) {
      return this.filteredCategoryList;
    }
    const searchTerm = this.search.toLowerCase();
    return this.filteredCategoryList.filter(
      (el: any) =>
        el.name?.toLowerCase().includes(searchTerm) ||
        el.email?.toLowerCase().includes(searchTerm) ||
        el.phone?.toLowerCase().includes(searchTerm)
    );
  }

  addImage() {
    document.getElementById('addImage')!.click();

    console.log(' i am img upload btn i am working ++++++');
  }
  upload(event: any) {
    const file: File = event.target.files[0];
    const formData = new FormData();
    formData.append('fileSource', file);
    console.log(formData);
    console.log(file);
    this.storage.upload(formData).subscribe((res: any) => {
      this.isLoading = false;
      if (res.status == 1) {
        this.category.image = res['fileName'];
      } else {
        Swal.fire(res.message);
      }
    });
  }
}
