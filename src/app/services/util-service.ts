import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
declare const CryptoJS: any; 

@Injectable({
  providedIn: 'root',
})
export class UtilService {
  Encrypt(data: any): any {
    const jsonData = JSON.stringify(data);
    const encrypted = CryptoJS.AES.encrypt(jsonData, environment.encKey);
    return encrypted;
  }
  Decrypt(data: any): any {
    const bytes = CryptoJS.AES.decrypt(data.toString(), environment.encKey);
    const jsonData = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(jsonData);
  }
}
