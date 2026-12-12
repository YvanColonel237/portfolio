import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent {
  codeSnippet = `@SpringBootApplication
public class PortfolioApplication {
  
  @Autowired
  private DeveloperService developer;
  
  public void buildAmazingApps() {
    developer.setSkills([
      "Java", "Spring Boot", 
      "Angular", "SQL"
    ]);
    developer.createAwesomeProjects();
  }
}`;
}