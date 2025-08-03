import { Component } from '@angular/core';

@Component({
  selector: 'app-texteditor',
  templateUrl: './texteditor.component.html',
  styleUrl: './texteditor.component.css',
  standalone:true
})
export class TexteditorComponent {
  editorContent: string = '';

  constructor() { }

  onInput(event: any) {
    const text = event.target.value;
    this.editorContent = text;
    console.log(this.editorContent)
  }

  applyBold(event: any) {
    event.target.value('bold');
  }

  applyItalic() {
    document.execCommand('italic');
  }

  applyUnderline() {
    document.execCommand('underline');
  }
}
