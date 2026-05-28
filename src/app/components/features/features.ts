import { Component } from '@angular/core';

interface Feature {
  icon: string;
  title: string;
  subtitle: string;
  desc: string;
  color: string;
}

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [],
  templateUrl: './features.html',
  styleUrl: './features.scss'
})
export class FeaturesComponent {
  features: Feature[] = [
    {
      icon: 'bi-qr-code-scan',
      title: 'PAGUE PELO PIX',
      subtitle: '5% OFF',
      desc: 'Pagamento instantâneo e seguro. Aproveite o desconto especial nas compras via Pix.',
      color: '#9353FF'
    },
    {
      icon: 'bi-arrow-left-right',
      title: 'TROCA GRÁTIS',
      subtitle: '30 dias',
      desc: 'Não gostou? Troque sem custo adicional em até 30 dias após a compra.',
      color: '#DAFF01'
    },
    {
      icon: 'bi-flower1',
      title: 'SUSTENTABILIDADE',
      subtitle: 'Moda responsável',
      desc: 'Compromisso com o meio ambiente. Moda que respeita o planeta e as pessoas.',
      color: '#22C55E'
    }
  ];
}
