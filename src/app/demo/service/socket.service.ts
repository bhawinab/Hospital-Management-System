import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root',
})
export class SocketService {
    private socket: Socket;

    baseUrl = environment.api.baseUrl;

    constructor() {
        // connect to the server using the io function
        this.socket = io(this.baseUrl, {
            autoConnect: true,
        });
    }

    // emit an event with some data to the server
    emit(event: string, data: any) {
        this.socket.emit(event, data);
    }

    // listen to an event from the server and return an observable
    listen(event: string) {
        return new Observable((subscriber) => {
            this.socket.on(event, (data) => {
                subscriber.next(data);
            });
        });
    }
}
