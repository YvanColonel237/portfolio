import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit, OnDestroy {
  phrases = [
    'Développeur Full-Stack Java/Angular',
    'Je construis des applications web robustes',
    'Expert en architectures scalables',
    'Passionné par le code de qualité'
  ];
  
  currentPhrase = '';
  currentPhraseIndex = 0;
  charIndex = 0;
  isDeleting = false;
  typingSpeed = 100;
  deletingSpeed = 50;
  pauseTime = 2000;
  
  private typingInterval: any;
  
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

  ngOnInit() {
    this.startTyping();
  }

  ngOnDestroy() {
    if (this.typingInterval) {
      clearInterval(this.typingInterval);
    }
  }

  startTyping() {
    this.type();
  }

  type() {
    const currentFullPhrase = this.phrases[this.currentPhraseIndex];
    
    if (this.isDeleting) {
      // Effacement
      this.currentPhrase = currentFullPhrase.substring(0, this.charIndex - 1);
      this.charIndex--;
      this.typingSpeed = this.deletingSpeed;
      
      if (this.charIndex === 0) {
        this.isDeleting = false;
        this.currentPhraseIndex = (this.currentPhraseIndex + 1) % this.phrases.length;
        this.typingSpeed = 500; // Pause avant de recommencer
      }
    } else {
      // Écriture
      this.currentPhrase = currentFullPhrase.substring(0, this.charIndex + 1);
      this.charIndex++;
      this.typingSpeed = this.typingSpeed;
      
      if (this.charIndex === currentFullPhrase.length) {
        this.isDeleting = true;
        this.typingSpeed = this.pauseTime; // Pause avant d'effacer
      }
    }
    
    setTimeout(() => this.type(), this.typingSpeed);
  }
}