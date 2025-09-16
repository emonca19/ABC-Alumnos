import { Career } from "../models/Career.js";

export class CareerService {
    constructor(db){
        this.db = db
    }

    list(){
        return this.db.data.careers;
    }

    create({ name, code }){
        const id = this.db.nextCareerId();
        const career = new Career({ id, name, code})
        this.db.data.careers.push(career);
        return career;
    }

    findById(Id){
        const career = this.findById(id);
        if (!career) return null;
        if (name) career.name = name;
        if (code) career.code = code;
        return career;
    }

    remove(id){
        const hasStudents = this.db.data.students.some(s => s.careerId === id);
        if (hasStudents){
            throw new Error("No se puede borrar: hay alumnos asignados a esta carrera.")
        }
        const before = this.db.data.career.length;
        this.db.data.careers = this.db.data.careers.filter( c => c.id !== id)
        return this.db.data.careers.length < before;
    }
}