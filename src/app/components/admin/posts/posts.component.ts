import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-posts',
  imports: [RouterLink,CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss'
})
export class PostsComponent implements OnInit {
  total: any;
  page = 1;
  perPage = 10;
  key: any = '';
  allAuditStatussList: Array<any> = [];
  searchControl: FormControl = new FormControl('');
  constructor(
    // private _adminService: AdminService, 
    // private dialog:MatDialog,
    // private _tosterService:ToastrService
  ) { }

  ngOnInit(): void {
    this.getAuditStatuss();
   this.onSearch();
  }

  //open mat dia log 
  openDialog(data?:any){
  //  const dialogRef = this.dialog.open(AddUpdateAuditStatusComponent, {
  //     data:data,
  //     width: '600px',
  //     height: 'auto'
  //   })
  //    dialogRef.afterClosed().subscribe((message: string) => {
  //     if (message == 'create' || message == 'update') {
  //       this.getAuditStatuss()
  //     } else {
  //       console.log('nothing happen');
  //     }
  //   });
  }
   //open View mat dia log 
  openViewDialog(data?:any){
  //  const dialogRef = this.dialog.open(ViewAuditStatusComponent, {
  //     data:data,
  //     width: '600px',
  //     height: 'auto'
  //   })
  //    dialogRef.afterClosed().subscribe((message: string) => {
  //     if (message == 'create' || message == 'update') {
  //       this.getAuditStatuss()
  //     } else {
  //       console.log('nothing happen');
  //     }
  //   });
  }
  //get audit Status
  getAuditStatuss() {
    // this._adminService
    //   .getAuditStatuss(this.page, this.perPage, this.key)
    //   .subscribe({
    //     next: (res: any) => {
    //       this.allAuditStatussList = res.data;
    //       this.total = res.pagination.total
    //     },
    //   });
  }
 changeEvent(event: any, id: any) {
  //  let status = 0;
  //   if (event.checked) {
  //     status = 1;
  //   }
  //   this._adminService.statusChangeAuditStatus(id, status).subscribe({
  //     next: (res: any) => {
  //       if (res.status === 200) {
  //         this._tosterService.success(res.message);
  //         this.getAuditStatuss();
  //       } else {
  //         this._tosterService.warning(res.message);
  //       }
  //     },
  //     error: (error: any) => {
  //       if (error.status == 422) {
  //         this._tosterService.warning(error.message);
  //       } else {
  //         this._tosterService.error("Internal server error");
  //       }
  //     },
  //   })
  }
  onPageChange(event:any): void {
    this.page = event.pageIndex + 1;
    this.perPage = event.pageSize;
    this.getAuditStatuss()

  }
  onSearch() {
    this.searchControl.valueChanges.pipe(debounceTime(550)).subscribe((value) => {
      this.key = value; // Capture the search input
      this.getAuditStatuss();
    });
  }
   download() {
      // Swal.fire({
      //   title: 'Do you want to Download?',
      //   icon: 'question',
      //   showCancelButton: true,
      //   confirmButtonColor: '#3085d6',
      //   cancelButtonColor: '#d33',
      //   confirmButtonText: 'Yes',
      // }).then((result) => {
      //   if (result.isConfirmed) {
      //     this._adminService.downloadAuditStatus(this.key).subscribe({
      //       next: (blob: Blob) => {
      //         const url = window.URL.createObjectURL(blob);
      //         const link = document.createElement('a');
      //         link.href = url;
      //         link.download = 'Audit-Status-Report.xlsx';
      //         link.click();
      //         window.URL.revokeObjectURL(url);
      //       },
      //       error: (err: any) => {
      //         if (err.error.status == 401 || err.error.status == 422) {
      //           this._tosterService.warning(err.error.message);
      //         } else {
      //           this._tosterService.warning('No Data Found');
      //         }
      //       }
      //     })
      //   }
      // })
  
    }
}
