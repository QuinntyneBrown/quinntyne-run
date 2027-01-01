import { Course } from './course';

/**
 * The MVP has one course. Add another here and it appears on the course screen. The first point is the start and
 * finish line. Don't repeat it at the end: the loop closes itself.
 */
export const COURSES: Course[] = [
  new Course('meadow-1k', 'Meadow Loop', 'Flat and fast. One lap, and you finish where you started.', 1000, [
    [0, 0], [55, 0], [105, -12], [140, -50], [135, -100], [95, -125], [50, -110],
    [10, -130], [-40, -150], [-90, -125], [-105, -75], [-90, -25], [-50, 0],
  ]),
];
