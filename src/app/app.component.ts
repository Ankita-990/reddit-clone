import { Component, HostBinding, OnInit } from '@angular/core';
import { Article } from './article/article.model';
import { ArticleComponent } from './article/article.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css',
})
export class AppComponent {
  addArticle(title: HTMLInputElement, link: HTMLInputElement): boolean {
    console.log(`Adding article ${title.value} with link: ${link.value}`);
    this.articles.push(new Article(title.value, link.value, 0));
    title.value = '';
    link.value = '';
    return false;
  }

  articles: Article[];

    constructor() {
      this.articles = [new Article('Angular 2', 'http://angular.io', 7),
                      new Article('FullStack', 'http://fullstack.io', 4),
                      new Article('Angular Homepage', 'http://angular.io', 2),
      ];
    }

    
  sortedArticles(): Article[] {
    return this.articles.sort((a: Article, b: Article) => b.votes - a.votes);
  }
}