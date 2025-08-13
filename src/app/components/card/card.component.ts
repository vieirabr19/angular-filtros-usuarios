import { AfterContentInit, Component, ContentChild, OnInit, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: false,
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss'
})
export class CardComponent implements OnInit, AfterContentInit {
  condition: boolean = true;

  @ContentChild('meuTemplate') content!: TemplateRef<any>;

  ngOnInit() {
    console.log('content ngOnInit', this.content);
  }

  ngAfterContentInit() {
    console.log('content ngAfterContentInit', this.content);
  }
}
