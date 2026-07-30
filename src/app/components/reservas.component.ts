import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ReservaService } from '../services/reserva.service';
import { Reserva } from '../models/reserva.model';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './reservas.component.html',
  styleUrls: ['./reservas.component.css']
})
export class ReservasComponent implements OnInit {
  reservas: Reserva[] = [];
  filtroEstado = '';
  editando = false;
  reservaIdEditando?: number;

  formulario: FormGroup;

  estados = ['pendiente', 'aprobada', 'cancelada'];

  constructor(private reservaService: ReservaService, private fb: FormBuilder) {
    this.formulario = this.fb.group({
      nombre_responsable: ['', Validators.required],
      correo_responsable: ['', [Validators.required, Validators.email]],
      aula: ['', Validators.required],
      fecha_reserva: ['', Validators.required],
      hora_inicio: ['', Validators.required],
      hora_fin: ['', Validators.required],
      motivo: ['', Validators.required],
      cantidad_participantes: [1, [Validators.required, Validators.min(1)]],
      estado: ['pendiente', Validators.required]
    });
  }

  ngOnInit(): void {
    this.cargarReservas();
  }

  cargarReservas(): void {
    if (this.filtroEstado) {
      this.reservaService.getReservasPorEstado(this.filtroEstado).subscribe(data => {
        this.reservas = data;
      });
    } else {
      this.reservaService.getReservas().subscribe(data => {
        this.reservas = data;
      });
    }
  }

  aplicarFiltro(): void {
    this.cargarReservas();
  }

  guardarReserva(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const reserva: Reserva = this.formulario.value;

    if (this.editando && this.reservaIdEditando) {
      this.reservaService.actualizarReserva(this.reservaIdEditando, reserva).subscribe(() => {
        this.resetFormulario();
        this.cargarReservas();
      });
    } else {
      this.reservaService.crearReserva(reserva).subscribe(() => {
        this.resetFormulario();
        this.cargarReservas();
      });
    }
  }

  editarReserva(reserva: Reserva): void {
    this.editando = true;
    this.reservaIdEditando = reserva.id;
    this.formulario.patchValue(reserva);
  }

  eliminarReserva(id?: number): void {
    if (!id) return;
    this.reservaService.eliminarReserva(id).subscribe(() => {
      this.cargarReservas();
    });
  }

  resetFormulario(): void {
    this.formulario.reset({
      nombre_responsable: '',
      correo_responsable: '',
      aula: '',
      fecha_reserva: '',
      hora_inicio: '',
      hora_fin: '',
      motivo: '',
      cantidad_participantes: 1,
      estado: 'pendiente'
    });
    this.editando = false;
    this.reservaIdEditando = undefined;
  }
}
