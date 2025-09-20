import app from '../src/app';

// مفيش types من @vercel/node
export default function handler(req: any, res: any) {
  return (app as any)(req, res);
}
