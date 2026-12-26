import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { CrearDiscotecaDTO } from '../../../../../core/dtos/discoteca/discoteca-create.dto';
import { Discoteca } from '../../../../../core/models/discoteca.model';
import { DiscotecaService } from '../../../../../core/services/discoteca/discoteca.service';
import { ButtonComponent } from '../../../../../shared/components/button/button.component';
import { TextfieldComponent } from '../../../../../shared/components/textfield/textfield.component';

@Component({
  selector: 'app-register-info',
  standalone: true,
  imports: [FormsModule, ButtonComponent, TextfieldComponent],
  templateUrl: './register-info.component.html',
  styleUrl: './register-info.component.scss'
})
export class RegisterInfoComponent {

  // ============================================================
  // DATOS DEL FORMULARIO
  // (Todo el CrearDiscotecaDTO)
  // ============================================================

  nombre: string = '';

  descripcion: string = '';

  telefono: string = '';

  email: string = '';

  direccion: string = '';

  contrasena: string = '';

  pais: string = 'Colombia';

  ciudad: string = 'Bogotá';

  /**
   * Opciones quemadas (por ahora solo Colombia / Bogotá).
   * Al ser combobox, se dejan como listas para poder agregar más luego.
   */
  readonly paises: string[] = ['Colombia'];

  readonly ciudades: string[] = ['Bogotá'];

  // ============================================================
  // ESTADO DEL REGISTRO
  // ============================================================

  cargando: boolean = false;

  error: string = '';

  discotecaRegistrada: Discoteca | null = null;

  constructor(
    private readonly router: Router,
    private readonly discotecaService: DiscotecaService
  ) {}

  // ============================================================
  // REGISTRAR DISCO TECA
  // ============================================================

  registrar(): void {

    if (this.cargando) {
      return;
    }

    this.cargando = true;
    this.error = '';

    const dto: CrearDiscotecaDTO = {
      nombre: this.nombre.trim(),
      descripcion: this.descripcion.trim(),
      telefono: this.telefono.trim(),
      email: this.email.trim(),
      direccion: this.direccion.trim(),
      contrasena: this.contrasena,
      pais: this.pais.trim(),
      ciudad: this.ciudad.trim()
    };

    this.discotecaService.crearDiscoteca(dto).subscribe({
      next: (discoteca) => {
        this.cargando = false;
        this.discotecaRegistrada = discoteca;
      },
      error: (err: unknown) => {
        console.error(err);
        this.cargando = false;
        this.error = 'No se pudo completar el registro. Verifica los datos e inténtalo de nuevo.';
      }
    });
  }

  // ============================================================
  // NAVEGACIÓN
  // ============================================================

  irAlLogin(): void {
    void this.router.navigate(['/']);
  }
}
