import { parentPort, workerData } from 'node:worker_threads'
import { pdfPages } from '../documents/pdf.mjs'
import { parseCvPages, parseJdPages } from '../documents/structured.mjs'
import { safeTaskError } from './tasks.mjs'

try {
  const { kind, bytes, sourceType, documentId, at } = workerData
  const pages = sourceType === 'pdf' ? await pdfPages(bytes) : [Buffer.from(bytes).toString('utf8')]
  const parsed = kind === 'cv-parse' ? parseCvPages(pages, { documentId, at }) : parseJdPages(pages, { documentId, at })
  if (Buffer.byteLength(JSON.stringify(parsed)) > 1536 * 1024) parentPort.postMessage({ errorCode: 'text-limit' })
  else parentPort.postMessage({ parsed })
} catch (error) { parentPort.postMessage({ errorCode: safeTaskError(error.code ?? 'parse-failed') }) }
