import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  constructor(private http: HttpClient) { }

  createSuject(model:any){
    return this.http.post(environment.baseApi + 'subjects', model)
  }

   updateSuject(model:any, id:number){
    return this.http.post(environment.baseApi + 'subjects/' + id, model)
  }

  getAllSubjects(){
    return this.http.get(environment.baseApi + 'subjects')
  }

  getSubject(id:number){
    return this.http.get(environment.baseApi + 'subjects/' + id)
  }

  deleteSubject(id:number){
    return this.http.delete(environment.baseApi + 'subjects/' + id)
  }

}
