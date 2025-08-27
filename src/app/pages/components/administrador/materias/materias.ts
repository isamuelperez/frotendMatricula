import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { FloatLabelModule } from 'primeng/floatlabel';
import { IconFieldModule } from 'primeng/iconfield';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { MateriaService } from '../../../services/materia/materia-service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-materias',
  imports: [
    ToastModule,
    ConfirmDialogModule,
    TableModule,
    FloatLabelModule,
    InputTextModule,
    IconFieldModule,
  ],
  templateUrl: './materias.html',
  styleUrl: './materias.css',
})

export class Materias implements OnInit, OnDestroy, AfterViewInit {
  
  materias : any[] = [];
    private searchSubject$ = new Subject<string>();
    private unsubscribe$ = new Subject<void>();
  
  
  constructor(
    private _materiaService: MateriaService,
    private messageService: MessageService,
    private confirmationService: ConfirmationService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(){
    this._materiaService.getAll().subscribe({
      next: (resp) => {
        this.materias = resp.data;
        console.log(this.materias);
        this.cd.detectChanges();
      },
      error: (error) => {
        this.messageService.add({
          severity: 'danger',
          summary: 'Fallo',
          detail: 'Error al obtener los registros',
          life: 3000,
        });
      },
    });
  }

    ngAfterViewInit(){
    setTimeout(()=>{
      this.load();
      this.cd.detectChanges();
    },1000)
  }

    ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
