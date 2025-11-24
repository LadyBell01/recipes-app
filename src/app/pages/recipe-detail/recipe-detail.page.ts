import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.page.html',
  styleUrls: ['./recipe-detail.page.scss'],
  standalone: false
})
export class RecipeDetailPage implements OnInit {

  recipe = {
    title: 'Pancakes de Arándanos',
    description: 'Esponjosos pancakes rellenos de arándanos frescos, perfectos para un desayuno especial.',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    time: '20 min',
    difficulty: 'Fácil',
    calories: '320 kcal',
    rating: 4.8,
    reviews: 124,
    author: 'Chef Ana',
    authorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    ingredients: [
      { name: 'Harina de trigo', amount: '1 taza' },
      { name: 'Leche', amount: '3/4 taza' },
      { name: 'Huevo', amount: '1 unidad' },
      { name: 'Azúcar', amount: '2 cdas' },
      { name: 'Polvo de hornear', amount: '1 cdita' },
      { name: 'Arándanos frescos', amount: '1/2 taza' },
      { name: 'Mantequilla derretida', amount: '2 cdas' }
    ],
    steps: [
      'En un bol grande, mezcla la harina, el azúcar, el polvo de hornear y una pizca de sal.',
      'En otro bol, bate el huevo con la leche y la mantequilla derretida.',
      'Vierte los ingredientes líquidos sobre los secos y mezcla hasta que se integren (no mezcles demasiado).',
      'Incorpora suavemente los arándanos a la masa.',
      'Calienta una sartén antiadherente a fuego medio y engrasa ligeramente.',
      'Vierte porciones de masa en la sartén y cocina hasta que aparezcan burbujas en la superficie.',
      'Voltea y cocina por el otro lado hasta que estén dorados. Sirve caliente con miel o jarabe.'
    ]
  };

  isFavorite = false;

  constructor(private navCtrl: NavController) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
  }

}
