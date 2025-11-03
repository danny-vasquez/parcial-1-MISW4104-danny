import { Component, OnInit } from '@angular/core';
import { Vehiculo } from '../vehiculo';
import { VehiculoService } from '../vehiculo.service';

@Component({
  selector: 'app-vehiculo-list',
  templateUrl: './vehiculo-list.component.html',
  styleUrls: ['./vehiculo-list.component.css']
})
export class VehiculoListComponent implements OnInit {

  vehiculos: Vehiculo[] = [];
  cantidadVehiculos: { [marca: string]: number } = {};

  constructor(private vehiculoService: VehiculoService) { }

  ngOnInit() {
    this.vehiculoService.getVehiculos().subscribe(data => {
      this.vehiculos = data;
      
      this.cantidadVehiculos = this.vehiculos.reduce((acc, vehiculo) => {
        acc[vehiculo.marca] = (acc[vehiculo.marca] || 0) + 1;
        return acc;
      }, {} as { [marca: string]: number });
    });

    
  }

}
