import { environment } from '../../environments/environment';

export class ApiPaths {
  baseUrl = environment.baseUrl;
  generatePPT = 'https://tpreport.graeon.ai/api/v1/graeon/generate-ppt-wingman';
}
