// Writes where the road of a course lies, one spot a metre, for the Blender scripts. The app's own course code works
// it out, so the road in the world and the road in the race are always the same road.
import { writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { COURSES } = await server.ssrLoadModule('/src/course/courses.ts');
const course = COURSES[0];
const spots = Array.from({ length: course.length }, (_, metre) => {
  const { x, z, dx, dz } = course.at(metre);
  return [x, z, dx, dz];
});
writeFileSync(process.argv[2], JSON.stringify({ id: course.id, name: course.name, length: course.length, spots }));
await server.close();
