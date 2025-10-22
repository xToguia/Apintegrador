import { Component, OnInit } from '@angular/core';
import { Api } from '../home/api';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false
})
export class DashboardPage implements OnInit {

  constructor(private apiService:Api){}

  ngOnInit() {
    this.carregarDados();
  }

carregarDados():any{
this.apiService.getSensores().subscribe({
  next:(data)=>{
    console.log(data);
  },
  error:(err)=>{
    console.log(err);
  }
});
}
}