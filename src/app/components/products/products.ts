import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  name: string;
  description: string;
  price: string;
  desktop: string;
  mobile: string;
  tablet: string;
  alt: string;
  badge?: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class ProductsComponent {
  products: Product[] = [
    {
      name: 'Camiseta Conforto',
      description: 'Tecido de algodão 100% fresquinho. Modelagem unissex em multicores.',
      price: 'R$ 70,00',
      desktop: 'meteora-assets-main/assets/Desktop/produtos/camiseta.png',
      tablet:  'meteora-assets-main/assets/Tablet/produtos/camiseta.png',
      mobile:  'meteora-assets-main/assets/Mobile/produtos/camiseta.png',
      alt: 'Modelo masculino vestindo camiseta marrom',
      badge: 'Mais Vendido'
    },
    {
      name: 'Calça Alfaiataria',
      description: 'Modelo Wide Leg em linho. Uma peça para a vida toda!',
      price: 'R$ 180,00',
      desktop: 'meteora-assets-main/assets/Desktop/produtos/calca.png',
      tablet:  'meteora-assets-main/assets/Tablet/produtos/calca.png',
      mobile:  'meteora-assets-main/assets/Mobile/produtos/calca.png',
      alt: 'Modelo feminina vestindo calça bege'
    },
    {
      name: 'Tênis Chunky',
      description: 'Snicker casual com solado mais alto. Modelo unissex.',
      price: 'R$ 250,00',
      desktop: 'meteora-assets-main/assets/Desktop/produtos/tenis.png',
      tablet:  'meteora-assets-main/assets/Tablet/produtos/tenis.png',
      mobile:  'meteora-assets-main/assets/Mobile/produtos/tenis.png',
      alt: 'Tênis branco chunky',
      badge: 'Novo'
    },
    {
      name: 'Jaqueta Jeans',
      description: 'Modelo unissex oversized com gola de camurça. Atemporal!',
      price: 'R$ 150,00',
      desktop: 'meteora-assets-main/assets/Desktop/produtos/jaqueta-jeans.png',
      tablet:  'meteora-assets-main/assets/Tablet/produtos/jaqueta-jeans.png',
      mobile:  'meteora-assets-main/assets/Mobile/produtos/jaqueta-jeans.png',
      alt: 'Modelo masculino vestindo jaqueta jeans'
    },
    {
      name: 'Óculos Redondo',
      description: 'Armação metálica em grafite com lentes arredondadas.',
      price: 'R$ 120,00',
      desktop: 'meteora-assets-main/assets/Desktop/produtos/oculos.png',
      tablet:  'meteora-assets-main/assets/Tablet/produtos/oculos.png',
      mobile:  'meteora-assets-main/assets/Mobile/produtos/oculos.png',
      alt: 'Modelo com óculos redondo'
    },
    {
      name: 'Bolsa Coringa',
      description: 'Bolsa camel em couro sintético de alta duração.',
      price: 'R$ 120,00',
      desktop: 'meteora-assets-main/assets/Desktop/produtos/bolsa.png',
      tablet:  'meteora-assets-main/assets/Tablet/produtos/bolsa.png',
      mobile:  'meteora-assets-main/assets/Mobile/produtos/bolsa.png',
      alt: 'Modelo feminina com bolsa bege',
      badge: 'Destaque'
    }
  ];
}
