import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { CarouselComponent } from './components/carousel/carousel';
import { CategoriesComponent } from './components/categories/categories';
import { ProductsComponent } from './components/products/products';
import { FeaturesComponent } from './components/features/features';
import { NewsletterComponent } from './components/newsletter/newsletter';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    CarouselComponent,
    CategoriesComponent,
    ProductsComponent,
    FeaturesComponent,
    NewsletterComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
