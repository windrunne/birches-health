import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { IntakeRecord } from "../domain/intake.js";

interface PersistedIntakes {
  records: IntakeRecord[];
}

export class IntakeRepository {
  private readonly filePath: string;
  private writeQueue: Promise<void> = Promise.resolve();

  constructor(filePath?: string) {
    this.filePath = filePath ?? path.resolve(process.cwd(), "data", "intakes.json");
  }

  async add(record: IntakeRecord): Promise<void> {
    this.writeQueue = this.writeQueue.then(async () => {
      await this.ensureDataFile();
      const current = await this.readAll();
      current.records.push(record);
      await writeFile(this.filePath, JSON.stringify(current, null, 2), "utf-8");
    });

    await this.writeQueue;
  }

  private async ensureDataFile(): Promise<void> {
    const folderPath = path.dirname(this.filePath);
    await mkdir(folderPath, { recursive: true });

    try {
      await readFile(this.filePath, "utf-8");
    } catch {
      const initial: PersistedIntakes = { records: [] };
      await writeFile(this.filePath, JSON.stringify(initial, null, 2), "utf-8");
    }
  }

  private async readAll(): Promise<PersistedIntakes> {
    const text = await readFile(this.filePath, "utf-8");
    const parsed = JSON.parse(text) as PersistedIntakes;

    if (!Array.isArray(parsed.records)) {
      return { records: [] };
    }

    return parsed;
  }
}
