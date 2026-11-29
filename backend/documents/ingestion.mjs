import { pdfPages } from './pdf.mjs'
import { cvParserVersion, parseCvPages } from './structured.mjs'

// Local synchronous ingestion until durable tasks land in Phase3. Failures preserve original PDF.
export async function ingestCv(bytes, versionId) {
  try {
    const parsed = parseCvPages(await pdfPages(bytes), { documentId: versionId })
    if (Buffer.byteLength(JSON.stringify(parsed)) > 1536 * 1024) return { parsed: null, processingState: 'Failed', parserVersion: cvParserVersion, processingError: 'text-limit' }
    return { parsed, processingState: 'Completed', parserVersion: cvParserVersion, processingError: null }
  } catch (error) {
    return { parsed: null, processingState: 'Failed', parserVersion: cvParserVersion,
      processingError: ['page-limit', 'text-limit', 'no-readable-text', 'unreadable-pdf'].includes(error.code) ? error.code : 'parse-failed' }
  }
}
