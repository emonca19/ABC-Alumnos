import { readFile, writeFile } from "fs/promises";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dirname, "data.json");

const DEFAULT_DATA = {
    students: [],
    careers: [],
    lastIds: { student: 0 , careers: 0 }
};

export class Database {
    constructor(){
        this.data = structuredClone(DEFAULT_DATA);
        this.loaded = false;
    }

    async load() {
        try{
            const raw = await readFile(DB_PATH, "utf8");
            this.data = JSON.parse(raw);
        }catch{
            await this.save();

        }
        this.loaded = true;
    }

    async save(){
        await writeFile(DB_PATH, JSON.stringify(this.data, null, 2), "utf8")
    }

    nextStudentId(){
        this.data.lastIds.student += 1;
        return this.data.lastIds.student;
    }

    nextCareerId(){
        this.data.lastIds.careers += 1;
        return this.data.lastIds.careers;
    }
}