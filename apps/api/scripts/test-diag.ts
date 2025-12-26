import * as dotenv from 'dotenv';
import path from 'path';

// Load env from current dir
dotenv.config({ path: path.join(__dirname, '../.env') });

import { searchWeb } from '../src/services/serperService';
import { generateJSON } from '../src/services/geminiService';

async function test() {
    console.log('--- DIAGNOSTIC START ---');
    console.log('SERPER_KEY:', process.env.SERPER_API_KEY ? 'Present' : 'MISSING');
    console.log('GEMINI_KEY:', process.env.GEMINI_API_KEY ? 'Present' : 'MISSING');

    // 1. Test Search
    console.log('\n1. Testing Serper (Search)...');
    try {
        const results = await searchWeb('test query', 1);
        console.log(`Search Results: ${results.length}`);
        if (results.length > 0) console.log('Sample:', results[0].title);
    } catch (e: any) {
        console.error('Search Failed:', e.message);
    }

    // 2. Test Gemini
    console.log('\n2. Testing Gemini (JSON Generation)...');
    try {
        const json = await generateJSON('Return {"status": "ok"} JSON');
        console.log('Gemini JSON:', JSON.stringify(json));
    } catch (e: any) {
        console.error('Gemini Failed:', e.message);
    }
    console.log('--- DIAGNOSTIC END ---');
}

test();
