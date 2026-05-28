import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Slide {
  mobile: string;
  tablet: string;
  desktop: string;
  alt: string;
  title?: string;
  subtitle?: string;
  cta?: string;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.html',
  styleUrl: './carousel.scss'
})
export class CarouselComponent implements OnInit, OnDestroy {
  currentSlide = 0;
  private autoPlayInterval: ReturnType<typeof setInterval> | null = null;

  slides: Slide[] = [
    {
      mobile: 'meteora-assets-main/assets/Mobile/banner1-mobile.png',
      tablet: 'meteora-assets-main/assets/Tablet/banner1-tablet.png',
      desktop: 'meteora-assets-main/assets/Desktop/banner1-desktop.png',
      alt: 'Modelo feminina vestindo blusa rosa fluorescente, em fundo lilás.',
      title: 'NOVA COLEÇÃO',
      subtitle: 'Descubra o estilo que é a sua cara.',
      cta: 'Ver Coleção'
    },
    {
      mobile: 'meteora-assets-main/assets/Mobile/banner2-mobile.png',
      tablet: 'meteora-assets-main/assets/Tablet/banner2-tablet.png',
      desktop: 'meteora-assets-main/assets/Desktop/banner2-desktop.png',
      alt: 'Modelo feminina utilizando óculos escuros e vestindo conjunto esportivo.',
      title: 'COLEÇÃO ATEMPORAL',
      subtitle: 'Estilo e qualidade para durar.',
      cta: 'Explorar'
    },
    {
      mobile: 'meteora-assets-main/assets/Mobile/banner3-mobile.png',
      tablet: 'meteora-assets-main/assets/Tablet/banner3-tablet.png',
      desktop: 'meteora-assets-main/assets/Desktop/banner3-desktop.png',
      alt: 'Modelo feminina utilizando óculos escuros, sentada em um sofá.',
      title: 'COLEÇÃO ATEMPORAL',
      subtitle: 'Alto impacto visual, baixo impacto ambiental!',
      cta: 'Comprar Agora'
    }
  ];

  ngOnInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.stopAutoPlay();
  }

  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) clearInterval(this.autoPlayInterval);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}
