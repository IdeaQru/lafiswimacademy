import { Pipe, PipeTransform } from '@angular/core';
import { Student } from '../models/student.model';

@Pipe({
  name: 'filterByPaymentStatus',
  standalone: true
})
export class FilterByPaymentStatusPipe implements PipeTransform {
  transform(students: Student[], status: string): number {
    if (!Array.isArray(students) || !status) {
      return 0;
    }

    return students.filter(student => student.paymentStatus === status).length;
  }
}
