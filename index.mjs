import crypto from 'node:crypto';
export function deriveSubkey(master, context) {
  return Buffer.from(crypto.hkdfSync('sha256', master, Buffer.alloc(32), context, 32)).toString('hex');
}
