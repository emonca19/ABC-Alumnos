import { Student } from "../models/Student.js";

export class StudentService {
    constructor(db, careerService){
        this.db = db;
        this.careerService = careerService;
    }


    list() {
        return this.db.data.students;
    }

    create({ name, email }){
        const id =  this.db.nextStudentId();
        const student = new Student({ id, name, email, careerId: null});
        this.db.data.students.push(student);
        return student
    }

    findById(id) {
        return this.db.data.student.find(s => s.id === id)
    }

    update(id, { name, email}){
        const student = this.findById(id);
        if(!student) return null;
        if (name) student.name = name;
        if (email) student.email = email;
        return student;
    }
    remove(id) {
    const before = this.db.data.students.length;
    this.db.data.students = this.db.data.students.filter(s => s.id !== id);
    return this.db.data.students.length < before;
  }

  
  assignCareer(studentId, careerId) {
    const student = this.findById(studentId);
    if (!student) throw new Error("Alumno no encontrado.");
    const career = this.careerService.findById(careerId);
    if (!career) throw new Error("Carrera no encontrada.");
    student.careerId = careerId;
    return student;
  }

  unassignCareer(studentId) {
    const student = this.findById(studentId);
    if (!student) throw new Error("Alumno no encontrado.");
    student.careerId = null;
    return student;
  }
}