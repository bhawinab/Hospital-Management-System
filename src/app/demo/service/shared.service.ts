import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({
    providedIn: 'root',
})
export class SharedService {
    constructor(private messageService: MessageService) {}

    getProductLink = (id: number | string) => `/pharmacy/inventory/stock/${id}`;

    getAppointmentsLink = (id: number | string) => `/appointments/${id}`;


}
