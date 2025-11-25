import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Banks } from '../banks';
import { NgFor } from '@angular/common';
import { BANKS } from '../bank';
@Component({
  selector: 'app-banks',
  imports: [RouterOutlet, NgFor,],
  templateUrl: './banks.component.html',
  styleUrl: './banks.component.css'
})
export class BanksComponent  {
  bank = BANKS;
  selectedBank!: Banks;

  constructor() {}

   onSelect(bank: Banks): void {
   this.selectedBank = bank;
  }

  ngOnInit():  void{
  }
}
