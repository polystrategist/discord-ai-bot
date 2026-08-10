import { readdirSync } from 'node:fs';

import { logger } from '@/common/logger/index.js';
import { ClientEventSchema } from '@/common/schemas/ClientEvent.js';
import { getRuntimeEventsPath } from '@/common/utils/runtimeRoot.js';

import { client } from '../client.js';

const TYPESCRIPT_EXTENSION_PATTERN = /\.ts$/u;

export const attachEventListeners = async () => {
  const eventsPath = getRuntimeEventsPath();
  // eslint-disable-next-line security/detect-non-literal-fs-filename -- path is derived from the local runtime root
  const eventFiles = readdirSync(eventsPath).filter(
    (file) => file.endsWith('.js') || file.endsWith('.ts'),
  );

  logger.debug(`Found ${eventFiles.length} event file(s)`);

  await Promise.all(
    eventFiles.map(async (file) => {
      try {
        const importName = file.replace(TYPESCRIPT_EXTENSION_PATTERN, '.js');
        const rawEvent: unknown = await import(`../events/${importName}`);
        const event = ClientEventSchema.parse(rawEvent);

        if (event.once) {
          client.once(event.name, event.execute);
        } else {
          client.on(event.name, event.execute);
        }

        logger.debug(
          `Attached event listener: ${event.name} (${event.once ? 'once' : 'on'})`,
        );
      } catch (error) {
        logger.error(
          `Failed to attach event listener from ${file}: ${String(error)}`,
        );
      }
    }),
  );
};
