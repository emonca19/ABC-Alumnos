export class Student{
    constructor({ id, name, email, careerId = null }){
        this.id = id;
        this.name = name;        
        this.email = email;       
        this.careerId = careerId;
    }

}