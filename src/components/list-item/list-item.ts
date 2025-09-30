// user-profile.ts
import { Component, input, output } from '@angular/core';
import { IEditListItem, IListItem } from '../../app/app';
import { FormsModule } from '@angular/forms';
import { InputField } from '../input-field/input-field';

@Component({
  selector: 'list-item',
  templateUrl: 'list-item.html',
  imports: [FormsModule, InputField],
})
export class ListItem {
  index = input.required<number>();
  item = input.required<IListItem>();

  onCheck = output<number>();
  onEdit = output<IEditListItem>();
  onDelete = output<number>();

  isEditing = false;

  editItem(content: string) {
    if (content === '' || content.length === 0) {
      return;
    }

    this.onEdit.emit({ index: this.index(), content: content });
    this.isEditing = false;
  }
}
