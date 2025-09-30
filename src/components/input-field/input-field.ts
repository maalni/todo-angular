// user-profile.ts
import { Component, input, OnInit, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'input-field',
  templateUrl: 'input-field.html',
  imports: [FormsModule],
})
export class InputField implements OnInit {
  class = input<string>();
  initialValue = input<string>();
  btnIcon = input.required<string>();

  onValue = output<string>();

  inputValue = '';

  ngOnInit() {
    this.inputValue = this.initialValue() ?? '';
  }

  submitValue() {
    this.onValue.emit(this.inputValue);
    this.inputValue = '';
  }
}
