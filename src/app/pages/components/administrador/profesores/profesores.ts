import { AfterViewInit, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DialogModule } from 'primeng/dialog';
import { FloatLabelModule } from 'primeng/floatlabel';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { Subject } from 'rxjs';
import { ConfirmationService, MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { ProfesorService } from '../../../services/profesor/profesor-service';

@Component({
  selector: 'app-profesores',
  imports: [
    CommonModule,
    ToastModule,
    ConfirmDialogModule,
    TableModule,
    ButtonModule,
    FormsModule,
    IconFieldModule,
    InputIconModule,
    DialogModule,
    ReactiveFormsModule,
    FloatLabelModule,
    InputTextModule,
  ],
  templateUrl: './profesores.html',
  styleUrl: './profesores.css'
})
export class Profesores implements OnInit, OnDestroy, AfterViewInit {

  profesores: any = [];
  filterValue: string = '';
  loading: boolean = true;
  showDialog: boolean = false;
  titleDialog: string = "";
  public myForm!: FormGroup;
  teacher : any = null;
  isEdit: boolean = false;
  submitted: boolean = false;
  private searchSubject$ = new Subject<string>();
  private unsubscribe$ = new Subject<void>();

  id: any = null;
  

  constructor(
    private _profesorService: ProfesorService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private fb: FormBuilder,
    private cd: ChangeDetectorRef
  ){}

  ngOnInit(): void {
    this.load()
    this.cd.detectChanges();
    this.cd.detectChanges();
  }
  
  ngAfterViewInit(){
    setTimeout(()=>{
      this.load();
      this.cd.detectChanges();
    },1000)
  }

  load() {

    this.myForm = this.fb.group({
      identification: ['', [Validators.required]],
      name: ['', [Validators.required]],
      email: ['', [Validators.required]],
      password: [''],
    });

    this._profesorService.getAll().subscribe({
      next: (resp) => {
       this.profesores = resp.data;
       console.log(this.profesores)
       this.cd.detectChanges();
      },
      error: (error) => {
         this.messageService.add({ severity: 'danger', summary: 'Fallo', detail: 'Error al obtener los registros', life: 3000 });
      }
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  hideDialog(){
    this.showDialog = false;
  }

  openDialog(){
    this.titleDialog = "Registrar Profesor";
    this.myForm.reset();
    this.teacher = null;
    this.submitted = false;
    this.isEdit = false;
    this.showDialog = true;
  }

  edit(teacher: any): void {
    this.teacher = { ...teacher};
    this.titleDialog = "Editar Profesor";
    this.isEdit = true;
    this.myForm.patchValue(teacher);
    this.showDialog = true;
  }

  save(): void {

    if(this.myForm.invalid){
      this.myForm.markAllAsTouched();
      return;
    }
    if(this.teacher !== null) {
      this.update();
      return;
    }
    this.create();

  }

  create() : void {
    this._profesorService.create(this.myForm.value).subscribe(resp => {
      console.log(resp);
      if(resp.status == 201) {
        this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Se actualizo correctamente', life: 3000 });
        return;
      }
     this.myForm.reset();
    });
  }

  update() : void {
    this._profesorService.update(this.teacher.id,this.myForm.value).subscribe(resp => {
      if(resp.status == 200) {
         this.messageService.add({ severity: 'success', summary: 'Éxito', detail: 'Se actualizo correctamente', life: 3000 });
        return;
      }
      this.myForm.reset();
    });
  }

  delete(id: any){

    

  }
}