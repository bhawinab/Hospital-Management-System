import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  baseURL = environment.api.baseUrl;

  constructor(private http:HttpClient) { }


  getAllPrivileges() {
    return this.http.get(`${this.baseURL}/role/privileges`);
  }

  getRolePrivileges(role: string) {
    return this.http.get(`${this.baseURL}/role/role-privileges/${role}`);
  }

  saveRolePrivilege(assignPrivilegeDto: any) {
    return this.http.post(`${this.baseURL}/role/assign-privilege`, assignPrivilegeDto);
  }


  deleteRolePrivilege(removePrivilegeDto: any) {
    return this.http.delete(`${this.baseURL}/role/remove-privilege`, {
      body: removePrivilegeDto,
    });
  }

  findAll(){
    return this.http.get(`${this.baseURL}/role`);
  }


}
