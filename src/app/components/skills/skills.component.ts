import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  skillCategories = [
    {
      title: 'Backend',
      skills: [
        { name: 'Java', icon: 'fab fa-java', level: 90 },
        { name: 'Spring Boot', icon: 'fas fa-leaf', level: 85 },
        { name: 'Hibernate/JPA', icon: 'fas fa-database', level: 80 }
      ]
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'Angular', icon: 'fab fa-angular', level: 85 },
        { name: 'TypeScript', icon: 'fas fa-code', level: 80 },
        { name: 'HTML/CSS', icon: 'fab fa-html5', level: 90 }
      ]
    },
    {
      title: 'Bases de données',
      skills: [
        { name: 'SQL', icon: 'fas fa-database', level: 90 },
        { name: 'MySQL', icon: 'fas fa-server', level: 85 },
        { name: 'PostgreSQL', icon: 'fas fa-database', level: 40 }
      ]
    },
    {
      title: 'DevOps & Outils',
      skills: [
        { name: 'Git/GitHub', icon: 'fab fa-github', level: 90 },
        { name: 'Docker', icon: 'fab fa-docker', level: 70 },
        { name: 'Outils IA', icon: 'fas fa-robot', level: 85 }
      ]
    }
  ];
}