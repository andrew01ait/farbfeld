import {env} from 'cloudflare:workers';
import {handleDeviceLink} from '../../../lib/device-link.js';

export function POST(req:Request){return handleDeviceLink(env.DB!,req);}
