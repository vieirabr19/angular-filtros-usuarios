import { Directive, HostBinding, Input } from "@angular/core";

@Directive({
  selector: '[appDisabled]',
  standalone: false
})
export class DisabledDirective {
  @Input() appDisabled: boolean = true;

  @HostBinding('disabled') get isDisable() {
    return this.appDisabled;
  }
}