import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";

export class Menu {
  constructor({ db, studentService, careerService }) {
    this.db = db;
    this.studentService = studentService;
    this.careerService = careerService;
    this.rl = readline.createInterface({ input, output });
  }

  async ask(prompt) {
    const ans = await this.rl.question(prompt);
    return ans.trim();
  }

  printHeader(title) {
    console.log("\n==============================");
    console.log(title);
    console.log("==============================");
  }

  printStudents() {
    const students = this.studentService.list();
    if (students.length === 0) {
      console.log("No hay alumnos.");
      return;
    }
    for (const s of students) {
      const career = s.careerId ? this.careerService.findById(s.careerId) : null;
      console.log(
        `ID: ${s.id} | ${s.name} <${s.email}> | Carrera: ${career ? career.name : "—"}`
      );
    }
  }

  printCareers() {
    const careers = this.careerService.list();
    if (careers.length === 0) {
      console.log("No hay carreras.");
      return;
    }
    for (const c of careers) {
      console.log(`ID: ${c.id} | ${c.name} (${c.code})`);
    }
  }

  async entityMenu() {
    this.printHeader("Menú Principal");
    console.log("1) Alumnos");
    console.log("2) Carreras");
    console.log("0) Salir");
    const opt = await this.ask("> Elige una opción: ");
    return opt;
  }

  async studentsMenu() {
    this.printHeader("Alumnos");
    console.log("1) Listar");
    console.log("2) Agregar");
    console.log("3) Editar");
    console.log("4) Borrar");
    console.log("5) Asignar carrera");
    console.log("6) Quitar carrera");
    console.log("0) Volver");
    const opt = await this.ask("> Elige una opción: ");
    return opt;
  }

  async careersMenu() {
    this.printHeader("Carreras");
    console.log("1) Listar");
    console.log("2) Agregar");
    console.log("3) Editar");
    console.log("4) Borrar");
    console.log("0) Volver");
    const opt = await this.ask("> Elige una opción: ");
    return opt;
  }

  async studentsFlow() {
    let loop = true;
    while (loop) {
      const opt = await this.studentsMenu();
      try {
        switch (opt) {
          case "1":
            this.printStudents();
            break;
          case "2":
            await this.addStudent();
            await this.db.save();
            break;
          case "3":
            await this.editStudent();
            await this.db.save();
            break;
          case "4":
            await this.deleteStudent();
            await this.db.save();
            break;
          case "5":
            await this.assignStudentCareer();
            await this.db.save();
            break;
          case "6":
            await this.unassignStudentCareer();
            await this.db.save();
            break;
          case "0":
            loop = false;
            break;
          default:
            console.log("Opción inválida.");
        }
      } catch (e) {
        console.error("Error:", e.message);
      }
    }
  }

  async addStudent() {
    const name = await this.ask("Nombre: ");
    const email = await this.ask("Email: ");
    const created = this.studentService.create({ name, email });
    console.log("Alumno creado:", created);
  }

  async editStudent() {
    const id = Number(await this.ask("ID del alumno a editar: "));
    const student = this.studentService.findById(id);
    if (!student) return console.log("No encontrado.");

    const name = await this.ask(`Nombre (${student.name}): `) || student.name;
    const email = await this.ask(`Email (${student.email}): `) || student.email;
    const updated = this.studentService.update(id, { name, email });
    console.log("Alumno actualizado:", updated);
  }

  async deleteStudent() {
    const id = Number(await this.ask("ID del alumno a borrar: "));
    const ok = this.studentService.remove(id);
    console.log(ok ? "Alumno eliminado." : "No encontrado.");
  }

  async assignStudentCareer() {
    this.printCareers();
    const studentId = Number(await this.ask("ID del alumno: "));
    const careerId = Number(await this.ask("ID de la carrera: "));
    const updated = this.studentService.assignCareer(studentId, careerId);
    console.log("Alumno asignado:", updated);
  }

  async unassignStudentCareer() {
    const studentId = Number(await this.ask("ID del alumno: "));
    const updated = this.studentService.unassignCareer(studentId);
    console.log("Carrera removida:", updated);
  }

  // --- Flujos Carreras ---
  async careersFlow() {
    let loop = true;
    while (loop) {
      const opt = await this.careersMenu();
      try {
        switch (opt) {
          case "1":
            this.printCareers();
            break;
          case "2":
            await this.addCareer();
            await this.db.save();
            break;
          case "3":
            await this.editCareer();
            await this.db.save();
            break;
          case "4":
            await this.deleteCareer();
            await this.db.save();
            break;
          case "0":
            loop = false;
            break;
          default:
            console.log("Opción inválida.");
        }
      } catch (e) {
        console.error("Error:", e.message);
      }
    }
  }

  async addCareer() {
    const name = await this.ask("Nombre de la carrera: ");
    const code = await this.ask("Código (ej: ISC): ");
    const created = this.careerService.create({ name, code });
    console.log("Carrera creada:", created);
  }

  async editCareer() {
    const id = Number(await this.ask("ID de la carrera a editar: "));
    const career = this.careerService.findById(id);
    if (!career) return console.log("No encontrada.");

    const name = await this.ask(`Nombre (${career.name}): `) || career.name;
    const code = await this.ask(`Código (${career.code}): `) || career.code;
    const updated = this.careerService.update(id, { name, code });
    console.log("Carrera actualizada:", updated);
  }

  async deleteCareer() {
    const id = Number(await this.ask("ID de la carrera a borrar: "));
    const ok = await this.careerService.remove(id);
    console.log(ok ? "Carrera eliminada." : "No encontrada.");
  }

  async close() {
    await this.rl.close();
  }
}
