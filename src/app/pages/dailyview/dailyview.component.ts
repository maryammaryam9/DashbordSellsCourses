import { Component } from '@angular/core';

import {  OnInit } from '@angular/core';
import { ApiserviceService } from 'src/app/services/apiservice.service';
import { StorageService } from 'src/app/services/storage.service';
import Swal from 'sweetalert2';
 import { environment } from 'src/environment/environment.prod';
   import { ViewChild, ElementRef } from '@angular/core';
  declare var bootstrap: any;
  

@Component({
  selector: 'app-dailyview',
  templateUrl: './dailyview.component.html',
  styleUrls: ['./dailyview.component.scss']
})
export class DailyviewComponent {


    constructor(
      private service: ApiserviceService,
      private storage: StorageService,
    ) {}
    @ViewChild('exampleModalRef') modalElement!: ElementRef;
    url = environment.url + "uploads/";
  isLoading: boolean = true;
  iscreate: boolean = true;
  _id:any
  searchItem: string = '';
  isActive: boolean = true;
  filteredActivityList:any=[];
  userList: any[] = [];
  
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
     address:"",
    status: 1,      // 0,1   
   
  };

 
//  Functions
  ngOnInit() {
    this.getAllActivities();
   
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
    this.service.getActivity().subscribe((res:any) => {
    this.isLoading = false;
    if (res['status'] == 1) {
    this.userList = res['data'];
    this.isActive=true;
    console.log(this.userList, 'here is the get users');
    this.filteredActivityList = this.userList.filter(el => el.status == "1"); // Filter active users by default
    console.log(this.filteredActivityList," this is filtered userList")
    }else{
    Swal.fire(res.message);
      }
    }
    )
  }

  addUser() {
    this.iscreate = true;
     this.Activity= {
    date: '',
    time: '',
    type: '',
    lat: 0,
     long: 0,
     address:"",
    status: 1,
   
  };
  }



  isValidEmail(email: string): boolean {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
  }

  createAcitivity() {
    if(this.iscreate){
      console.log(this.Activity," this is Create ");
      if (this.Activity.date != '' && this.Activity.time != '' && this.Activity.type != '' ) { 
        this.service.activityCreates(this.Activity).subscribe(res => {
          console.log(res, 'here is the response of the create Activity');
          this.isLoading = false;
          if (res['message'] == 'success') {
             this.closeModal();
          this.resetform();
          Swal.fire('Added successfully'),
           this.getAllActivities()
          } else {
            Swal.fire('Email Already exist')
          }
        }
        )
      }else{
        Swal.fire('Form is invalid')
      }
    }else{
      console.log(" this is update user")
     
     console.log(this.Activity," this is user update ")
      if(this.Activity.date != '' && this.Activity.time != ''  && this.Activity.type!=''){
     this.service.updateActivity( this._id, this.Activity).subscribe((res:any) => {
       console.log(res, " this is update res");
      this.isLoading = false;
     if(res.status==1){
       this.closeModal();
     this.getAllActivities();
     this.resetform();
     Swal.fire('Updated Successfully');
     }else{
    Swal.fire(res.message)
     }
       });
      }else{
        Swal.fire('Form is invalid')
      }
      }
    }


  resetform() {
    this.iscreate=false
     this.Activity= {
    date: '',
    time: '',
    type: '',
    lat: 0,
     long: 0,
     address:"",
    status: 1,
  };
    
    }
    userUpdate(item: any) {
       this.iscreate=false;
       console.log(" mai  upadet hu ")
      let data= JSON.parse(JSON.stringify(item));
    console.log(data," this is item +++");
    this.Activity=data
     this._id=data._id
    }
         


     deleteUser(item:any) {
   console.log(item," this is delete id ++++++++++++");
   let deleteActivity={
   status:"-1"  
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
    return   this.service.updateActivity( item._id, deleteActivity).subscribe((data: any) => {
    console.log(data); 
    this.isLoading = false;
    this.ngOnInit()
    })},
     allowOutsideClick: () => !Swal.isLoading(),
    }).then((result) => {
                console.log(result," this is res")
                if (result.value) {
                    console.log(result.value);
                  Swal.fire('Deleted!', 'Your file has been deleted.', 'success')
                } else {
                  Swal.fire('Cancelled!', 'Your file has been save.', 'error')
                }
    }) 
      } 
      


  Active() {
    this.isActive = true;
    this.filteredActivityList = this.userList.filter(user => user.status == "1"); 
       console.log(" mai active users hai");
        console.log(  this.filteredActivityList ," this is active users")
  }
  InActive() {
    this.isActive = false;
    this.filteredActivityList = this.userList.filter(user => user.status == "0");
    console.log(" mai Inactive users hai")
  }

filteredCheckList() {
  if (!this.searchItem) {
    return this.filteredActivityList;
  }
  const searchTerm = this.searchItem.toLowerCase();
  return this.filteredActivityList.filter((el:any) => 
     el.username.toLowerCase().includes(searchTerm) || 
     el.email.toLowerCase().includes(searchTerm) ||
     el.phone.toLowerCase().includes(searchTerm)  
  );
}

  //    addImage() {
  // document.getElementById('addImage')!.click();

  //   console.log(" i am img upload btn i am working ++++++");
  // }
  //     upload(event:any) {
  //       const file: File = event.target.files[0]
  //       const formData = new FormData()
  //       formData.append('File', file)
  //       console.log(formData);
  //            console.log(file)
  //       this.storage.upload(formData).subscribe((res: any) => {
  //         this.isLoading = false;
  //         if (res.status == 1) {
  //           this.user.image = res['fileName']
  //         }else{
  //           Swal.fire(res.message);
  //         }
  //       });
  //     }





//  google map 
redirectToMap(lat: number, long: number) {
  const googleMapUrl = `https://www.google.com/maps?q=${lat},${long}`;
  window.open(googleMapUrl, '_blank');
}


}
