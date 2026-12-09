import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cgcCentres} from '../src/config/cgcCentres.js';
test('existing affiliations remain available and UKZN is a submission and filter option',()=>{
 assert.deepEqual(Object.keys(cgcCentres),['spu','ufs','ufh','ul','wsu','nwu','univen','ukzn']);
 assert.equal(cgcCentres.ukzn,'University of KwaZulu-Natal');
 assert.ok(Object.isFrozen(cgcCentres));
});
