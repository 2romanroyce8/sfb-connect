import test from 'node:test';
import assert from 'node:assert/strict';
import { demoConfig, chapters } from '../../lib/agency/demoConfig';
test('existing demos retain the complete default walkthrough',()=>assert.deepEqual(chapters(demoConfig(null)),['intro','chat','voice','crm','booking','complete']));
test('saved component order controls the public walkthrough and rejects unknown stages',()=>assert.deepEqual(chapters(demoConfig({components:['voice','unsafe','voice','crm']})),['intro','voice','crm','booking','complete']));
test('empty component choices do not add live stages',()=>assert.deepEqual(chapters(demoConfig({components:[]})),['intro','booking','complete']));
test('agent configuration bounds free text and never accepts arbitrary voice settings',()=>{const c=demoConfig({instructions:'x'.repeat(2000),voice:'injected',language:'invalid'});assert.equal(c.instructions.length,1200);assert.equal(c.voice,'Provider default');assert.equal(c.language,'English');});
