import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { baseUrl } from '../../shared/global-variables';
import { TeamsApiPaths } from './teamsApiPaths';

@Injectable({
  providedIn: 'root'
})
export class TeamService {
  
  constructor() { }
  private readonly http = inject(HttpClient);
  r_api = new TeamsApiPaths();
  getApi(path: string, params: any = {}) {
    return this.http.get(`${baseUrl}${path}`, { params: params });
  }
}
