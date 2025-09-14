import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { Observable, ReplaySubject } from 'rxjs';
@Component({
  selector: 'app-add-update-post',
  imports: [FormsModule, ReactiveFormsModule, CommonModule,DragDropModule],
  templateUrl: './add-update-post.component.html',
  styleUrl: './add-update-post.component.scss'
})
export class AddUpdatePostComponent implements OnInit{
  form!: FormGroup;
  isEdit = false;
  previewUrl:any
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
  }

  createForm() {
    this.form = this.fb.group({
    templet_image: [null, Validators.required],
    description: [null],
    companyName: [''],
    address: [''],
    companyNameX: 259,
    companyNameY:-580, // default Y position
    addressX: [160.20001220703125],     // default X position
    addressY: [-68],      // default Y position
    companyFontSize: [18], // default font size
    addressFontSize: [16]  // default font size
    });
  }

  get control() {
    return this.form.controls;
  }
  // Drag event (already correct)
onDragEnd(event: any, field: 'company' | 'address') {
  const { x, y } = event.source.getFreeDragPosition();
  if (field === 'company') {
    this.form.patchValue({ companyNameX: x, companyNameY: y });
  } else {
    this.form.patchValue({ addressX: x, addressY: y });
  }
}
  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => this.previewUrl = reader.result;
      reader.readAsDataURL(file);
          this.convertFile({ file: file }).subscribe(base64 => {
      this.control['templet_image'].patchValue(base64)
    });
    }
  }
  convertFile({ file }: { file: File; }): Observable<string> {
    const result = new ReplaySubject<string>(1);
    const reader = new FileReader();
    reader.readAsBinaryString(file);
    reader.onload = (event: any) => result.next(btoa(event.target.result.toString()));
    return result;
  }
  onSubmit() {
    console.log('Form Data:', this.form.value);
    // Here you can send form.value to backend
  }
  // onSubmit(){
  //   this.isEdit ? this.onEdit(): this.onAdd();
  // }
  onAdd(){
    if (this.form.valid) {
      // this._adminService.addAuditStatus(this.form.value).subscribe({
      //   next:(res:any)=>{
      //     if (res.status==200) {
      //       this._toasterService.success(res.message)
      //       this.closeDialog('create');
      //     }else{
      //       this._toasterService.warning(res.message);
      //     }
      //   },
      //   error:(err:any)=>{
      //     if (err.error.status==422) {
      //       this._toasterService.warning(err.error.message)
      //     } else {
      //       this._toasterService.error(err.error.message)
      //     }
      //   }
      // })
    } else {
      // this._toasterService.warning("Fill required fields");
      this.form.markAllAsTouched();
    }
  }
  onEdit(){
if (this.form.valid) {
      // this._adminService.updateAuditStatus(this.audit_status_id,this.form.value).subscribe({
      //   next:(res:any)=>{
      //     if (res.status==200) {
      //       this._toasterService.success(res.message)
      //       this.closeDialog('update');
      //     }else{
      //       this._toasterService.warning(res.message);
      //     }
      //   },
      //   error:(err:any)=>{
      //     if (err.error.status==422) {
      //       this._toasterService.warning(err.error.message)
      //     } else {
      //       this._toasterService.error(err.error.message)
      //     }
      //   }
      // })
      
    } else {
      // this._toasterService.warning("Fill required fields");
      this.form.markAllAsTouched();
    }
  }
  getAuditStatus(id:any){
    // this._adminService.getAuditStatus(id).subscribe({
    //   next:(res:any)=>{
    //     const data = res.data;
    //     this.control['audit_status_name'].patchValue(data.audit_status_name);
    //     this.control['description'].patchValue(data.description);
    //   }
    // })
  }
  closeDialog(message?: any) {
    // this.dialogRef.close(message);
  }
}