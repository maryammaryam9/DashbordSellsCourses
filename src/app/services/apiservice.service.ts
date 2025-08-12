import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment/environment.prod';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiserviceService {
  url = environment.url;
  constructor(private http: HttpClient) { }

  // uploadImage(file): Observable<any> {
  //   const fd = new FormData();
  //   fd.append("image", file);
  //   return this.http.post(this.url + "/", fd);
  // }

  getToken() {
    console.log(
      localStorage.getItem('token'),
      '=========================================================================='
    );
    return localStorage.getItem('token');
  }
  //  yaha py admin ki services hein

  //  Festival Dashboard Apis ++++

  adminLogin(data: any): Observable<any> {
    // console.log(this.url + 'user/login');
    return this.http.post(this.url + 'admin/login', data);
  }

  adminCreates(data: any): Observable<any> {
    return this.http.post(this.url + 'admin/create', data); // hadiya
  }


  updateAdmin(id: any, data: any) {
    console.log(id, ' this is id ', data, ' this is data ');
    return this.http.put(this.url + 'admin/update/' + id, data);
  }


  getAdmin() {
    return this.http.get(this.url + 'admin/getAllAdmins');
  }


  getCount() {
    return this.http.get(this.url + 'admin/count');
  }





  // for users

  userCreates(data: any): Observable<any> {
    return this.http.post(this.url + 'user/create', data); // hadiya
  }
  updateUser(id: any, data: any) {
    console.log(id, ' this is id ', data, ' this is data ');
    return this.http.put(this.url + 'user/update/' + id, data);
  }
  getUser() {
    return this.http.get(this.url + 'user/getAllUsers ');
  }





  //  category 

  categoryCreate(data: any): Observable<any> {
    return this.http.post(this.url + 'category/create', data); // hadiya
  }
  categoryUpdate(id: any, data: any) {
    console.log(id, ' this is id ', data, ' this is data ');
    return this.http.put(this.url + 'category/update/' + id, data);
  }
  getCategory() {
    return this.http.get(this.url + 'category/getAll ');
  }









  //  For  seeting 
  settingcreate(data: any, id: any): Observable<any> {
    return this.http.post(this.url + "setting/create/" + id, data);
  }



  settingsget() {
    return this.http.get(this.url + "setting/get");
  }




  //  Orders apis



  updateOrder(id: any, data: any) {
    console.log(id, ' this is id ', data, ' this is data ');
    return this.http.put(this.url + 'order/update/' + id, data);
  }
  getOrders() {
    return this.http.get(this.url + 'order/getAll ');
  }



  //  For Products 
  // for users

  productCreates(data: any): Observable<any> {
    return this.http.post(this.url + 'course/create', data); // hadiya
  }
  updateProduct(id: any, data: any) {
    console.log(id, ' this is id ', data, ' this is data ');
    return this.http.put(this.url + 'course/update/' + id, data);
  }
  getProduct() {
    return this.http.get(this.url + 'course/getAll ');
  }




  //   ye waly abhi is  project mai nahi cahieye 
  getReport(data: any) {
    console.log(data, "this is data of report");

    const url = `${this.url}activity/reports/${data.year}/${data.month}`;
    console.log(url, "← final API URL");

    return this.http.get(url);
  }



  //  for  Activity

  activityCreates(data: any): Observable<any> {
    return this.http.post(this.url + 'activity/create', data); // hadiya
  }

  updateActivity(id: any, data: any) {
    console.log(id, ' this is id ', data, ' this is data ');
    return this.http.put(this.url + 'activity/update/' + id, data);
  }



  getActivity() {
    return this.http.get(this.url + 'activity/getAll');
  }


}
