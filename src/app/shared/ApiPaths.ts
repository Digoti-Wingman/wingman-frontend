import { environment } from '../../environments/environment';

export class ApiPaths {
  baseUrl = environment.baseUrl;
  generatePPT = 'https://wingman-ppt.vercel.app/api/v1/wingman/generate-ppt-wingman';
}
