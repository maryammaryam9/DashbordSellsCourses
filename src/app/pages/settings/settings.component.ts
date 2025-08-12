import { Component, OnInit } from '@angular/core';
import { ApiserviceService } from '../../services/apiservice.service';
import { StorageService } from '../../services/storage.service';
import { environment } from '../../../environment/environment.prod';
import Swal from 'sweetalert2';
import * as ClassicEditor from '@ckeditor/ckeditor5-build-classic';

@Component({
  selector: 'app-setting',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent implements OnInit {
  public Editor = ClassicEditor;

  ppConfig: any = {
  toolbar: ['bold', 'italic', 'underline', '|', 'bulletedList', 'numberedList', '|', 'undo', 'redo'],
  placeholder: 'Enter Privacy Policy',
};

tncConfig: any = {
  toolbar: ['bold', 'italic', 'underline', '|', 'bulletedList', 'numberedList', '|', 'undo', 'redo'],
  placeholder: 'Enter Terms & Conditions',
};


  isLoading = true;
  url = environment.url;
  id: any;

  settings = {
    pp: '',
    tnc: '',
  };


  constructor(
    private service: ApiserviceService,
    private storage: StorageService
  ) {}

  ngOnInit(): void {
    this.getsettingsdata();
  }

  saveText() {
     console.log(this.settings, " this is settings ")
    this.service.settingcreate(this.settings, this.id).subscribe((res: any) => {
      this.isLoading = false;
      if (res.status == 1) {
        Swal.fire('Updated successfully');
        this.ngOnInit();
      } else {
        Swal.fire(res.message);
      }
    });
  }

  addOption() {
  }

  trackByIndex(index: number): number {
    return index;
  }

  getsettingsdata() {
    this.service.settingsget().subscribe((res: any) => {
      this.isLoading = false;
      if (res.status == 1) {
        this.settings.pp = res.data.pp;
        this.settings.tnc = res.data.tnc;
        this.id = res.data._id;
      } else {
        Swal.fire(res.message);
      }
    });
  }
}
