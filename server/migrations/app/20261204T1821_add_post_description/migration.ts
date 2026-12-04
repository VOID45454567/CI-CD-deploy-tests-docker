#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/62cf86137b3d7e2f17bbefb93f681711b790578938c051758fc1653ee24297d8/contract';
import endContract from '../../snapshots/62cf86137b3d7e2f17bbefb93f681711b790578938c051758fc1653ee24297d8/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/de0326a8209b6a1a2663b6c532079b8e86f21dae6728979fa9cb63826a867b5e/contract';
import startContract from '../../snapshots/de0326a8209b6a1a2663b6c532079b8e86f21dae6728979fa9cb63826a867b5e/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Post',
        column: 'description',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
