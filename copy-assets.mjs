import { copyFileSync } from 'fs';
import { join } from 'path';

const src = 'C:\\Users\\\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c\\.gemini\\antigravity\\brain\\9678b673-4156-49c5-b261-3c7dd69555ad';
const dst = 'H:\\Python\\Pomnim\\pomnimvsegda\\public';

const files = [
    ['premium_bg_1772185958378.png', 'bg-premium.png'],
    ['portrait_1_1772185977122.png', 'portrait-1.png'],
    ['portrait_2_1772185993959.png', 'portrait-2.png'],
    ['portrait_3_1772186037239.png', 'portrait-3.png'],
];

for (const [from, to] of files) {
    try {
        copyFileSync(join(src, from), join(dst, to));
        console.log('✅ Copied:', to);
    } catch (e) {
        console.error('❌ Error copying', to, e.message);
    }
}

console.log('Done!');
