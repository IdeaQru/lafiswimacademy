import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../../components/footer/footer';
import { Nav } from '../../components/nav/nav';


@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, Nav, Footer],
  templateUrl: './main-layout.html',
  styleUrls: ['./main-layout.scss']
})
export class MainLayout {}
