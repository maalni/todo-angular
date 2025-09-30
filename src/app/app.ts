import { Component } from '@angular/core';
import { ListItem } from '../components/list-item/list-item';
import { InputField } from '../components/input-field/input-field';

export interface IListItem {
  content: string;
  checked: boolean;
}

export interface IEditListItem {
  index: number;
  content: string;
}

@Component({
  selector: 'app-root',
  imports: [ListItem, InputField],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  items: IListItem[] = [];
  error = '';

  addListItem(content: string) {
    this.error = '';

    if (content === '' || content.length === 0) {
      this.error = 'Input cannot be empty';
      return;
    }

    if (this.items.filter((item) => item.content === content).length > 0) {
      this.error = 'Item was already added to list';
      return;
    }

    this.items.push({ content: content, checked: false });
  }

  checkListItem(index: number) {
    this.items = this.items.map((item, i) => {
      if (index === i) {
        return { ...item, checked: !item.checked };
      }

      return item;
    });
  }

  editListItem(editItem: IEditListItem) {
    console.log('edit:', editItem.index);

    this.items = this.items.map((item, i) => {
      if (editItem.index === i) {
        return { ...item, content: editItem.content };
      }

      return item;
    });
  }

  deleteListItem(index: number) {
    this.items = this.items.filter((_, i) => index !== i);
  }
}
