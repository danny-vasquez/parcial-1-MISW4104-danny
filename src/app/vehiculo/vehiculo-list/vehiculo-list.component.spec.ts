/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { VehiculoListComponent } from './vehiculo-list.component';
import { VehiculoService } from '../vehiculo.service';
import { of } from 'rxjs';
import { Vehiculo } from '../vehiculo';
import { faker } from '@faker-js/faker';

describe('VehiculoListComponent', () => {
  let component: VehiculoListComponent;
  let fixture: ComponentFixture<VehiculoListComponent>;
  let vehiculoService: VehiculoService;

  const datosVehiculos: Vehiculo[] = Array.from({ length: 3 }, (_, i) => ({
    id: i + 1,
    marca: faker.vehicle.manufacturer(),
    linea: faker.vehicle.model(),
    modelo: Number(faker.date.past().getFullYear()),
    kilometraje: faker.number.int({ min: 1000, max: 100000 }),
    color: faker.color.human(),
    referencia: faker.vehicle.type(),
    imagen: faker.image.urlLoremFlickr({ category: 'car' })
  }));


  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule],
      declarations: [VehiculoListComponent],
      providers: [VehiculoService]
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VehiculoListComponent);
    component = fixture.componentInstance;
    vehiculoService = TestBed.inject(VehiculoService);

    spyOn(vehiculoService, 'getVehiculos').and.returnValue(of(datosVehiculos));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('verificar creacion correcta de tabla', () => {
    fixture.detectChanges();
    const tableRows = fixture.debugElement.queryAll(By.css('table tr'));
    const passed = tableRows.length === 4;

    console.log('se crea correctamente');
    expect(passed).toBeTrue();
  });
});