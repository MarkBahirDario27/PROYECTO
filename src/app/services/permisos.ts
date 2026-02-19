import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PermisosService {
  puedeGestionar: boolean = false;
  puedeCancelar: boolean = false;

  constructor() { }

  actualizarPermisos(gestionar: boolean, cancelar: boolean) {
    this.puedeGestionar = gestionar;
    this.puedeCancelar = cancelar;
    console.log('Permisos actualizados:', { gestionar, cancelar });
  }
  setPermisoCancelar(valor: boolean) {
    this.puedeCancelar = valor;
  }
}