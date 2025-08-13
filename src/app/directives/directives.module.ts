import { NgModule } from "@angular/core";

import { HighlightDirective } from "./highlight.directive";
import { DisabledDirective } from "./disabled.directive";

const importDirectives = [
  HighlightDirective,
  DisabledDirective,
];

@NgModule({
  declarations: importDirectives,
  exports: importDirectives,
})
export class DirectivesModule {}