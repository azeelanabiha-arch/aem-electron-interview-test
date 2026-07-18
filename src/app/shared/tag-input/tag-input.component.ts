import {
  Component,
  forwardRef
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR
} from '@angular/forms';

@Component({
  selector: 'app-tag-input',
  templateUrl: './tag-input.component.html',
  styleUrls: ['./tag-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TagInputComponent),
      multi: true
    }
  ]
})
export class TagInputComponent implements ControlValueAccessor {
  tags: string[] = [];
  isDisabled = false;

  private onChange: (tags: string[]) => void = () => {};
  private onTouched: () => void = () => {};

  addTag(event: KeyboardEvent): void {
    if (event.key !== 'Enter' && event.key !== ',') {
      return;
    }

    event.preventDefault();

    const input = event.target as HTMLInputElement;
    const tag = input.value.trim().replace(/,$/, '');

    if (tag && !this.tags.includes(tag)) {
      this.tags = [...this.tags, tag];
      this.onChange(this.tags);
    }

    input.value = '';
    this.onTouched();
  }

  removeTag(index: number): void {
    if (this.isDisabled) {
      return;
    }

    this.tags = this.tags.filter((_, tagIndex) => tagIndex !== index);
    this.onChange(this.tags);
    this.onTouched();
  }

  markAsTouched(): void {
    this.onTouched();
  }

  writeValue(value: string[] | null): void {
    this.tags = Array.isArray(value) ? [...value] : [];
  }

  registerOnChange(fn: (tags: string[]) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }
}