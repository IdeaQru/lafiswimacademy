import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


import { About } from '../../components/swimming/about/about';
import { Coaches } from '../../components/swimming/coaches/coaches';
import { Gallery } from '../../components/swimming/gallery/gallery';
import { Hero } from '../../components/swimming/hero/hero';
import { Pricing } from '../../components/swimming/pricing/pricing';
import { NewsComponent } from '../../components/swimming/news/news';
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    Hero,
    About,
    Pricing,
    Coaches,
    NewsComponent,
    Gallery
  ],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home {}
