import { Component, HostBinding, Input, OnInit } from '@angular/core';
import { Article } from './article.model';

@Component({
  selector: 'app-article',
  standalone: false,
  templateUrl: './article.component.html',
  styleUrl: './article.component.css'
})
export class ArticleComponent implements OnInit {
  @HostBinding('attr.class') cssClass = 'row';
  @Input() article!: Article;

    constructor() {
      // this.article = new Article('Angular 2', 'http://angular.io', 7);
    }

    voteUp(): boolean {
      this.article.voteUp();
      return false;
    }

    voteDown(): boolean {
      this.article.voteDown();
      return false;
    }

    ngOnInit(): void {
      
    }
}
