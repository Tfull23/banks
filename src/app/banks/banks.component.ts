import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Bank } from '../bank';
import { Banks } from '../banks';
import { NgFor } from '@angular/common';
@Component({
  selector: 'app-banks',
  imports: [RouterOutlet],
  templateUrl: './banks.component.html',
  styleUrl: './banks.component.css'
})
export class BanksComponent implements OnInit {
  bank = BANK;
  selectedBank!: Bank;

  constructor() {}

   onSelect(bank: Bank): void {
   this.selectedBank = bank;
  }

  ngOnInit():  void{
  }
}
