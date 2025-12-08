// Compatibility wrapper: explicitly import from the TypeScript module to avoid
// accidentally re-exporting this same file (which caused a circular import).
import certificatesDefault, { certificates } from './certificates.ts';

export { certificates };
export default certificatesDefault;
