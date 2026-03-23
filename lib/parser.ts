import * as pdf from 'pdf-parse';
import mammoth from 'mammoth';

export async function parsePDF(buffer: Buffer): Promise<string> {
  try {
    // pdf-parse might be a function or have a default export
    const pdfParser = (pdf as any).default || pdf;
    const data = await pdfParser(buffer);
    return data.text;
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to parse PDF');
  }
}

export async function parseDOCX(buffer: Buffer): Promise<string> {
  try {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } catch (error) {
    console.error('Error parsing DOCX:', error);
    throw new Error('Failed to parse DOCX');
  }
}

export async function extractTextFromFile(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const fileType = file.type;

  if (fileType === 'application/pdf') {
    return parsePDF(buffer);
  } else if (
    fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    fileType === 'application/msword'
  ) {
    return parseDOCX(buffer);
  } else {
    throw new Error('Unsupported file type');
  }
}
