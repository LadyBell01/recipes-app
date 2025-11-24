import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage {

  categories = [
    { id: 1, name: 'Desayuno', icon: 'cafe-outline', active: true },
    { id: 2, name: 'Almuerzo', icon: 'restaurant-outline', active: false },
    { id: 3, name: 'Cena', icon: 'moon-outline', active: false },
    { id: 4, name: 'Postres', icon: 'ice-cream-outline', active: false },
    { id: 5, name: 'Bebidas', icon: 'wine-outline', active: false },
  ];

  recipes = [
    {
      id: 1,
      title: 'Pancakes de Arándanos',
      time: '20 min',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      author: 'Chef Ana',
      category: 'Desayuno'
    },
    {
      id: 2,
      title: 'Pasta Carbonara',
      time: '30 min',
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      author: 'Mario Rossi',
      category: 'Almuerzo'
    },
    {
      id: 3,
      title: 'Ensalada César',
      time: '15 min',
      rating: 4.2,
      image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      author: 'Green Life',
      category: 'Cena'
    },
    {
      id: 4,
      title: 'Tarta de Queso',
      time: '45 min',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      author: 'Sweet Tooth',
      category: 'Postres'
    }
  ];

  constructor(private router: Router) { }

  selectCategory(id: number) {
    this.categories.forEach(c => c.active = c.id === id);
    // Filter logic would go here
  }

  openRecipe(id: number) {
    this.router.navigate(['/recipe-detail']);
  }

}
