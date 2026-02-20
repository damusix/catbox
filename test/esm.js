import * as Code from '@hapi/code';
import * as Lab from '@hapi/lab';


const lab = Lab.script();
const { before, describe, it } = lab;
export { lab };
const expect = Code.expect;


describe('import()', () => {

    let Catbox;

    before(async () => {

        Catbox = await import('../lib/index.js');
    });

    it('exposes all methods and classes as named imports', () => {

        expect(Object.keys(Catbox)).to.equal([
            'Client',
            'Policy',
            'policy'
        ]);
    });
});
