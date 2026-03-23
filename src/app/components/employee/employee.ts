import { Component } from '@angular/core';

@Component({
  selector: 'app-employee',
  standalone: true, // 
  imports: [],
  templateUrl: './employee.html',
  styleUrls: ['./employee.css'], // 👈 también corregí esto (plural)
})
export class EmployeeComponent {}
