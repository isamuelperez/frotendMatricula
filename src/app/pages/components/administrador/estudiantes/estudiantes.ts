import { CommonModule } from '@angular/common';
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
import { EstudianteService } from '../../../services/estudiante/estudiante-service';
import { ConfirmationService, MessageService } from 'primeng/api';

@Component({
  selector: 'app-estudiantes',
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
  templateUrl: './estudiantes.html',
  styleUrl: './estudiantes.css',
})
export class Estudiantes implements OnInit, OnDestroy, AfterViewInit {

  estudiantes: any = [];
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
    //private _apiService: ApiService,
    private _estudianteService: EstudianteService,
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
      programa: ['', [Validators.required]],
      email: ['', [Validators.required]],
      password: [''],
    });

    this._estudianteService.getAll().subscribe({
      next: (resp) => {
       this.estudiantes = resp.data;
       console.log(this.estudiantes)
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
    this.titleDialog = "Registrar Proyecto";
    this.myForm.reset();
    this.submitted = false;
    this.isEdit = false;
    this.showDialog = true;
  }

  edit(teacher: any): void {
    this.teacher = { ...teacher};

    this.titleDialog = "Editar Proyecto";
    this.isEdit = true;
    this.myForm.patchValue(teacher);
    this.showDialog = true;
  }

  save(): void {

    

  }

  delete(id: any){

    

  }
}