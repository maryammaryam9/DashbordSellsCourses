import { Component, OnInit } from '@angular/core';
import { ApiserviceService } from 'src/app/services/apiservice.service';
import { StorageService } from 'src/app/services/storage.service';
import Swal from 'sweetalert2';
import { environment } from 'src/environment/environment.prod';
import { ViewChild, ElementRef } from '@angular/core';
declare var bootstrap: any;
@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent {
  @ViewChild('exampleModalRef') modalElement!: ElementRef;
  constructor(
    private service: ApiserviceService,
    private storage: StorageService
  ) { }
  url = environment.url + 'uploads/';
  isLoading: boolean = true;
  iscreate: boolean = true;
  searchItem: string = '';
  isActive: boolean = true;
  masterProductList: any = [];
  _id = '';
  productList: any[] = [];
  CategoryList: any = [];
  masterCategoryList: any = [];
  status = [
    { name: 'Active', value: 1 },
    { name: 'Inactive', value: 0 },
  ];

  product: any = {
    name: '',
    desc: '',
    file: [],
    price: 0,
    userId: "",
    catId: '',
    duration: '',
    status: 1,
  };

  //  Functions
  ngOnInit() {
    this.getAllProducts();
    this.getAllCategory();
  }

  getAllProducts() {
    this.service.getProduct().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.masterProductList = res['data'];
        this.isActive = true;
        console.log(this.masterProductList, 'here is the get products');
        this.productList = this.masterProductList.filter(
          (el: any) => el.status == '1'
        ); // Filter active users by default
        console.log(this.productList, ' this is filtered userList');
      } else {
        Swal.fire(res.message);
      }
    });
  }

  getAllCategory() {
    this.service.getCategory().subscribe((res: any) => {
      this.isLoading = false;
      if (res['status'] == 1) {
        this.masterCategoryList = res['data'];
        this.isActive = true;
        console.log(this.masterCategoryList, 'here is the get masterCategory');
        this.CategoryList = this.masterCategoryList.filter(
          (el: any) => el.status == '1'
        ); // Filter active users by default
        console.log(this.CategoryList, ' this is filtered CategoryList');
      } else {
        Swal.fire(res.message);
      }
    });
  }

  AddProduct() {
    this.iscreate = true;
    this.product = {
      name: '',
      desc: '',
      price: 0,
      file: [],
      catId: '',
      barcode: '',
      status: 1,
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

  createProduct() {
    if (this.iscreate) {
      console.log(this.product, ' this is Create ');
      if (
        this.product.name !== '' &&
        this.product.catId !== ''
      ) {
        this.service.productCreates(this.product).subscribe((res) => {
          console.log(res, 'here is the response of the create Product');
          this.isLoading = false;
          if (res['message'] == 'success') {
            const modalInstance = bootstrap.Modal.getInstance(
              this.modalElement.nativeElement
            );
            this.closeModal();

            this.resetform();
            Swal.fire('Added successfully'), this.getAllProducts();
          } else {
            Swal.fire(res.message);
          }
        });
      } else {
        Swal.fire('Form is invalid');
      }
    } else {
      console.log(' this is update user');

      console.log(this.product, ' this is produict update ');
      if (
        this.product.name !== '' &&
        this.product.catId !== ''
      ) {
        this.service
          .updateProduct(this._id, this.product)
          .subscribe((res: any) => {
            console.log(res, ' this is update res');
            this.isLoading = false;
            if (res.status == 1) {
              this.closeModal();
              this.getAllProducts();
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
    this.product = {
      name: '',
      desc: '',
      file: [],
      catId: '',
      price: 0,
      userId: "",
      duration: "",
      status: 1,
    };
  }
  userUpdate(item: any) {
    this.iscreate = false;
    console.log(' mai  upadet hu ');
    let data = JSON.parse(JSON.stringify(item));
    console.log(data, ' this is item +++');
    this.product = data;
    this.product.catId = data.catId._id
    this._id = data._id;

  }

  deleteUser(id: any) {
    console.log(id, ' this is delete id ++++++++++++');
    let Deleteproduct = {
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
          .updateProduct(id._id, Deleteproduct)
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
    this.productList = this.masterProductList.filter(
      (el: any) => el.status == '1'
    );
    console.log(' mai active users hai');
    console.log(this.productList, ' this is active products');
  }
  InActive() {
    this.isActive = false;
    this.productList = this.masterProductList.filter(
      (el: any) => el.status == '0'
    );
    console.log(' mai Inactive product hai');
  }

  filteredProducts() {
    if (!this.searchItem) {
      return this.productList;
    }

    const searchTerm = this.searchItem.toLowerCase();

    return this.productList.filter((el: any) =>
      el.name?.toLowerCase().includes(searchTerm) ||
      el.qty?.toString().toLowerCase().includes(searchTerm) ||
      el.price?.toString().toLowerCase().includes(searchTerm) ||
      el.catId?.name?.toLowerCase().includes(searchTerm)
    );
  }


  // addImage() {
  //   document.getElementById('addImage')!.click();

  //   console.log(' i am img upload btn i am working ++++++');
  // }











  uploadedFiles: any[] = [];
  video = "";
  mediaTypeCheck = "";
  editIndex: number | null = null;
  onFileClick(index: number) {
    this.editIndex = index;
    document.getElementById("addImage")?.click();
  }

  addImage() {
    document.getElementById("addImage")?.click();
  }

  upload(event: any) {
    const files: FileList = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const formData = new FormData();
    formData.append("fileSource", file);

    this.storage.upload(formData).subscribe((res: any) => {
      this.isLoading = false;
      if (res.status == 1) {
        const fileName = res.fileName;
        if (this.editIndex !== null && this.editIndex >= 0) {

          this.product.file[this.editIndex] = fileName;
          this.editIndex = null;
        } else {
          // Add new file
          if (Array.isArray(this.product.file)) {
            this.product.file.push(fileName);
          }
        }
      }
    });
    (event.target as HTMLInputElement).value = '';
  }

  removeFile(index: number) {
    if (index > -1 && index < this.product.file.length) {
      this.product.file.splice(index, 1);
    }
  }

  UpdateFile(index: number, newFileName: string) {
    if (index > -1 && index < this.product.file.length) {
      this.product.file[index] = newFileName;
    }
  }

  checkFileType(file: string) {
    let image = "";
    const imageUrl = this.url;

    try {
      const extension = file.split(".").pop()?.toLowerCase();

      if (extension === "pdf") {
        image = "https://cdn-icons-png.flaticon.com/512/8304/8304482.png";
      } else if (["jpg", "jpeg", "png"].includes(extension!)) {
        image = imageUrl + file;
      } else if (["mp4", "mov", "webm", "3gp"].includes(extension!)) {
        image = "https://e7.pngegg.com/pngimages/935/651/png-clipart-video-file-format-icon-video-icon-file-rectangle-video-thumbnail.png";
      } else if (["pptx", "ppt"].includes(extension!)) {
        image = "https://img.icons8.com/color/96/microsoft-powerpoint-2019.png";
      } else if (["xlsx", "xls"].includes(extension!)) {
        image = "https://cdn-icons-png.flaticon.com/512/8361/8361467.png";
      } else if (["docx", "doc", "txt"].includes(extension!)) {
        image = "https://cdn-icons-png.flaticon.com/512/9207/9207490.png";
      } else {
        image = "assets/thumbnail.png";
      }
    } catch {
      image = "assets/thumbnail.png";
    }

    return image;
  }

  isVideo(fileName: string) {
    return /\.(mp4|webm|ogg|mov|3gp)$/i.test(fileName);
  }


}
