import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  projects = [
    {
      title: 'Application de Gestion',
      description: 'Application complète de gestion avec authentification, CRUD et rapports. Architecture RESTful avec Spring Boot et interface moderne avec Angular.',
      technologies: ['Java', 'Spring Boot', 'Angular', 'MySQL'],
      github: 'https://github.com/YvanColonel237/Actuator_AVEC_SPRING_BOOT',
      demo: '#'
    },
    {
      title: 'API RESTful',
      description: 'API robuste avec Spring Boot, gestion des erreurs, validation et documentation Swagger. Tests unitaires et d\'intégration.',
      technologies: ['Java', 'Spring Boot', 'JUnit', 'Swagger'],
      github: 'https://github.com/YvanColonel237/Sentiment-Analysis-with-Spring-Boot-framework',
      demo: '#'
    },
    {
      title: 'Portfolio Dynamique',
      description: 'Portfolio moderne et responsive avec Angular, animations fluides et design professionnel.',
      technologies: ['Angular', 'TypeScript', 'CSS3'],
      github: 'https://github.com/YvanColonel237',
      demo: '#'
    }
  ];
}