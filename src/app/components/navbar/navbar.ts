import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  menuOpen = false;
  activeSection = 'home';

  navigateTo(section: string, event: Event) {
    event.preventDefault();

    const element = document.getElementById(section);
    if (!element) {
      return;
    }

    this.activeSection = section;
    this.menuOpen = false;
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `#${section}`);
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    const sections = [
      'home',
      'about',
      'education',
      'skills',
      'projects',
      'contact'
    ];

    const scrollPosition = window.scrollY + 150;

    for (const section of sections) {
      const element = document.getElementById(section);

      if (
        element &&
        element.offsetTop <= scrollPosition
      ) {
        this.activeSection = section;
      }
    }
  }
}