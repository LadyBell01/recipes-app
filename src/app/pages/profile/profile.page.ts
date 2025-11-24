import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false
})
export class ProfilePage implements OnInit {

  user = {
    name: 'Leidy Herrera',
    username: '@leidychef',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
    bio: 'Amante de la cocina y los postres. Siempre experimentando con nuevos sabores.',
    stats: {
      recipes: 24,
      followers: '1.2k',
      following: 150
    }
  };

  favoriteRecipes = [
    {
      id: 1,
      title: 'Pancakes de Arándanos',
      image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      rating: 4.8
    },
    {
      id: 3,
      title: 'Ensalada César',
      image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      rating: 4.2
    },
    {
      id: 5,
      title: 'Smoothie Verde',
      image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      rating: 4.6
    }
  ];

  constructor(private navCtrl: NavController) { }

  ngOnInit() {
  }

  goBack() {
    this.navCtrl.back();
  }

}
