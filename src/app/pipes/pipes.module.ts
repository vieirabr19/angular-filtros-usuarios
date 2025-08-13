import { NgModule } from "@angular/core";

import { StatusPipe } from "./status.pipe";
import { PhonePipe } from "./phone.pipe";
import { ObjectEmptyPipe } from "./object-empty.pipe";
import { AddressPipe } from "./address.pipe";
import { ValueEmptyPipe } from "./value-empty.pipe";
import { TruncatePipe } from "./truncate.pipe";
import { StatusImagePipe } from "./status-image.pipe";

let importPipes = [
  ObjectEmptyPipe,
  StatusPipe,
  PhonePipe,
  AddressPipe,
  ValueEmptyPipe,
  TruncatePipe,
  StatusImagePipe,
];

@NgModule({
  declarations: importPipes,
  exports: importPipes
})
export class PipesModule {}