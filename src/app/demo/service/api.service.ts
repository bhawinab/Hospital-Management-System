import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
};

type HttpRequestParams =
    | HttpParams
    | {
          [param: string]:
              | string
              | number
              | boolean
              | ReadonlyArray<string | number | boolean>;
      };

@Injectable({
    providedIn: 'root',
})
export class ApiService {
    baseUrl = environment.api.baseUrl;
    constructor(private http: HttpClient) {}

    get = (url: string, params: any = {}) =>
        this.http.get(`${this.baseUrl}/${url}`, {
            params: JSON.parse(JSON.stringify(params)),
            // headers,
        });
    post = ({
        url,
        data,
        params = {},
    }: {
        url: string;
        data: any;
        params?: HttpRequestParams;
    }) => this.http.post(`${this.baseUrl}/${url}`, data, { params, headers });
    put = ({
        url,
        data,
        params = {},
    }: {
        url: string;
        data: any;
        params?: any;
    }) =>
        this.http.put(`${this.baseUrl}/${url}`, data, {
            params: JSON.parse(JSON.stringify(params)),
            // headers,
        });
    delete = (url: string, params: any = {}) =>
        this.http.delete(`${this.baseUrl}/${url}`, {
            params: JSON.parse(JSON.stringify(params)),
            // headers,
        });
}
