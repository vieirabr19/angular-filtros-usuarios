import { Directive, ElementRef, HostListener, inject } from "@angular/core";

@Directive({
  selector: '[apphighlight]',
  standalone: false
})
export class HighlightDirective {
  private el = inject(ElementRef);

  @HostListener('mouseenter') onMouseEnter() {
    // this.highlight('yellow');
    this.el.nativeElement.style.backgroundColor = 'yellow';
  }

  @HostListener('mouseleave') onMouseLeave() {
    // this.highlight('');
    this.el.nativeElement.removeAttribute('style');
  }
  
  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }

}