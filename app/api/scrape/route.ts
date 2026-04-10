import { NextResponse } from 'next/server';
import { chromium } from 'playwright';
import { google } from 'googleapis';
import path from 'path';

const SPREADSHEET_ID = '11bVxPBXBhoBJ7KIHjo2j2xJv1VTCv3dheMyvy_26No4';

async function authSheets() {
    try {
        const auth = new google.auth.GoogleAuth({
            keyFile: path.join(process.cwd(), 'credentials.json'),
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });
        const client = await auth.getClient();
        return google.sheets({ version: 'v4', auth: client as any });
    } catch (e) {
        console.error('Error in authSheets:', e);
        throw e;
    }
}

export async function POST(req: Request) {
    let browser;
    try {
        const { query } = await req.json();
        if (!query) {
            return NextResponse.json({ error: 'Falta la consulta de búsqueda' }, { status: 400 });
        }

        console.log(`Iniciando scrape para: ${query}`);
        
        browser = await chromium.launch({ headless: true });
        const context = await browser.newContext({ 
            locale: 'es-AR',
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            viewport: { width: 1280, height: 720 }
        });
        const page = await context.newPage();

        const searchUrl = `https://www.google.com/maps/search/${encodeURIComponent(query)}`;
        
        try {
            await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 90000 });
        } catch (e) {
            console.warn('Reintentando navegación principal...');
            await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 90000 });
        }
        
        await page.waitForTimeout(5000);

        await page.evaluate(async () => {
            const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));
            const scrollableDiv = document.querySelector('div[role="feed"]');
            if (!scrollableDiv) return;

            let lastHeight = 0;
            let retries = 0;
            let totalScrolls = 0;
            
            while (retries < 2 && totalScrolls < 5) {
                scrollableDiv.scrollTop = scrollableDiv.scrollHeight;
                await sleep(1500);
                totalScrolls++;
                
                if (scrollableDiv.scrollHeight === lastHeight) {
                    retries++;
                } else {
                    retries = 0;
                    lastHeight = scrollableDiv.scrollHeight;
                }
            }
        });

        const placeLinks = await page.evaluate(() => {
            const links = Array.from(document.querySelectorAll('a[href*="/maps/place/"]'));
            return links.map((a: any) => a.href).filter((v, i, a) => a.indexOf(v) === i);
        });

        console.log(`Se encontraron ${placeLinks.length} enlaces. Procesando los primeros 5...`);

        const leads = [];
        for (const url of placeLinks.slice(0, 5)) {
            try {
                await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
                await page.waitForTimeout(1500);
                
                const data = await page.evaluate(() => {
                    const titleEl = document.querySelector('h1');
                    const title = titleEl ? titleEl.innerText.trim() : 'Sin nombre';
                    
                    const buttons = Array.from(document.querySelectorAll('button[data-item-id]'));
                    let phone = '';
                    let address = '';
                    
                    for (let btn of buttons) {
                        const id = btn.getAttribute('data-item-id') || '';
                        if (id.includes('phone:tel:')) {
                            phone = btn.getAttribute('aria-label')?.replace(/teléfono:\s*/i, '').trim() || '';
                        }
                        if (id === 'address') {
                            address = btn.getAttribute('aria-label')?.replace(/dirección:\s*/i, '').trim() || '';
                        }
                    }
                    return { title, phone, address };
                });

                if (data.title !== 'Sin nombre') {
                    let cleanedPhone = data.phone.replace(/[^0-9+]/g, '');
                    let waLink = '';
                    if (cleanedPhone) {
                        if (cleanedPhone.startsWith('0')) cleanedPhone = cleanedPhone.substring(1);
                        cleanedPhone = cleanedPhone.replace(/^([1-9]{2,4})15(\d{6,8})$/, '$1$2');
                        waLink = `https://wa.me/549${cleanedPhone}`;
                    }

                    leads.push({
                        id: Math.random().toString(36).substr(2, 9),
                        nombre: data.title,
                        telefono: waLink || data.phone || 'N/A',
                        direccion: data.address || 'N/A',
                        status: 'new',
                        timestamp: 'Recién extraído'
                    });
                }
            } catch (err) {
                console.error(`Omitiendo lead por error en: ${url}`);
            }
        }

        await browser.close();

        if (leads.length > 0) {
            try {
                const sheets = await authSheets();
                const values = [
                    ['Nombre', 'WhatsApp', 'Dirección', 'Timestamp'],
                    ...leads.map(l => [l.nombre, l.telefono, l.direccion, l.timestamp])
                ];

                await sheets.spreadsheets.values.update({
                    spreadsheetId: SPREADSHEET_ID,
                    range: 'A1',
                    valueInputOption: 'USER_ENTERED',
                    requestBody: { values }
                });
                console.log('Google Sheets actualizado correctamente.');
            } catch (sheetError) {
                console.error('Error actualizando Sheets:', sheetError);
            }
        }

        return NextResponse.json({ leads });

    } catch (error: any) {
        if (browser) await browser.close();
        console.error('Error crítico en Scraper:', error);
        return NextResponse.json({ error: 'Error en el servidor de extracción.' }, { status: 500 });
    }
}
