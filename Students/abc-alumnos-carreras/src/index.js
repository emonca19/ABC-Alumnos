import { Database } from "./storage/Database.js";
import { CareerService } from "./services/CareerService.js";
import { StudentService } from "./services/StudentService.js";
import { Menu } from "./ui/Menu.js";

async function main() {
  const db = new Database();
  await db.load();

  const careerService = new CareerService(db);
  const studentService = new StudentService(db, careerService);
  const menu = new Menu({ db, studentService, careerService });

  let running = true;
  while (running) {
    const opt = await menu.entityMenu();
    switch (opt) {
      case "1":
        await menu.studentsFlow();
        break;
      case "2":
        await menu.careersFlow();
        break;
      case "0":
        running = false;
        break;
      default:
        console.log("Opción inválida.");
    }
  }

  await db.save();
  await menu.close();
  console.log("¡Hasta luego!");
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
