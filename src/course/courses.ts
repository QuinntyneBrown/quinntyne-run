import { Course } from './course';

/** The MVP has one course. Add another here and it appears on the course screen. */
export const COURSES: Course[] = [
  new Course('meadow-1k', 'Meadow Loop', 'Flat and fast. Seven bends, then a straight run to the line.', 1000, [
    [0, 0], [60, 0], [130, -10], [190, -50], [200, -110], [150, -150], [90, -130],
    [50, -170], [-10, -200], [-75, -175], [-105, -115], [-110, -45],
  ]),
];
