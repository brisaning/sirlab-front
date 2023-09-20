import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private users = [
    { 
      id: 1, 
      name: 'Juan',
      lastname: 'Reyes',
      rol: [
       { 'id':1 , 'name':'admin'}
      ]
    },
    { 
      id: 2, 
      name: 'franco',
      lastname: 'Reyes',
      rol: [
        { 'id':2 , 'name':'evaluador lider'},
       { 'id':3 , 'name':'evaluador junior'}
      ]
    },
    { 
      id: 3, 
      name: 'osar',
      lastname: 'Reyes',
      rol: [
        { 'id':4 , 'name':'administrativo'}
      ]
    },
  ];

  getMockData() {
    return this.users;
  }
}
