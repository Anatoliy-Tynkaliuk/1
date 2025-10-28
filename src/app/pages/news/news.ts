import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news.html',
  styleUrls: ['./news.css']
})
export class NewsComponent {
  newsList = [
    {
      title: 'Україна перемогла Італію 2:1!',
      description: 'Національна збірна України здобула блискучу перемогу над Італією у драматичному матчі Ліги Націй.',
      image: 'https://images.unsplash.com/photo-1594737625785-cf1a0c6e6e4c?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'Новий головний тренер команди',
      description: 'Федерація футболу офіційно оголосила призначення нового головного тренера національної збірної.',
      image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=60'
    },
    {
      title: 'Молодіжна збірна підкорює Європу',
      description: 'U21 команда України продовжує вражати — чергова перемога у кваліфікації на чемпіонат Європи!',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9891b6d2d?auto=format&fit=crop&w=800&q=60'
    }
  ];
}
