import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Category {
  name: string;
  desktop: string;
  mobile: string;
  tablet: string;
  alt: string;
  icon: string;
}

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.html',
  styleUrl: './categories.scss'
})
export class CategoriesComponent {
  categories: Category[] = [
    {
      name: 'Camisetas',
      desktop: 'meteora-assets-main/assets/Desktop/categorias/categoria-camiseta.png',
      tablet:  'meteora-assets-main/assets/Tablet/categorias/categoria-camiseta.png',
      mobile:  'meteora-assets-main/assets/Mobile/categorias/categoria-camiseta.png',
      alt: 'Camiseta masculina de manga na cor verde',
      icon: 'bi-bag'
    },
    {
      name: 'Bolsas',
      desktop: 'meteora-assets-main/assets/Desktop/categorias/categoria-bolsa.png',
      tablet:  'meteora-assets-main/assets/Tablet/categorias/categoria-bolsas.png',
      mobile:  'meteora-assets-main/assets/Mobile/categorias/categoria-bolsas.png',
      alt: 'Bolsa feminina de couro na cor marrom',
      icon: 'bi-handbag'
    },
    {
      name: 'Calcados',
      desktop: 'meteora-assets-main/assets/Desktop/categorias/categoria-calcados.png',
      tablet:  'meteora-assets-main/assets/Tablet/categorias/categoria-calcados.png',
      mobile:  'meteora-assets-main/assets/Mobile/categorias/categoria-calcados.png',
      alt: 'Par de tenis unissex colorido',
      icon: 'bi-bag-check'
    },
    {
      name: 'Calcas',
      desktop: 'meteora-assets-main/assets/Desktop/categorias/categoria-calcas.png',
      tablet:  'meteora-assets-main/assets/Tablet/categorias/categoria-calcas.png',
      mobile:  'meteora-assets-main/assets/Mobile/categorias/categoria-calcas.png',
      alt: 'Quatro calcas jeans dobradas',
      icon: 'bi-bag-check'
    },
    {
      name: 'Casacos',
      desktop: 'meteora-assets-main/assets/Desktop/categorias/categoria-casacos.png',
      tablet:  'meteora-assets-main/assets/Tablet/categorias/categoria-casacos.png',
      mobile:  'meteora-assets-main/assets/Mobile/categorias/categoria-casacos.png',
      alt: 'Casaco masculino na cor marrom',
      icon: 'bi-bag-check'
    },
    {
      name: 'Oculos',
      desktop: 'meteora-assets-main/assets/Desktop/categorias/categoria-oculos.png',
      tablet:  'meteora-assets-main/assets/Tablet/categorias/categoria-oculos.png',
      mobile:  'meteora-assets-main/assets/Mobile/categorias/categoria-oculos.png',
      alt: 'Oculos de Sol com lentes arredondadas',
      icon: 'bi-eyeglasses'
    }
  ];
}
