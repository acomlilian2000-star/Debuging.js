// my task
// // Test Case 
// const data = [1, 3, 4, 6, 7, 9, 10]; 
// const cleaned = cleanDatabase(data);
// console.log("Final Array:", cleaned); function cleanDatabase(recordIds) { 
//  // Requirement: Remove all odd numbers from the array 
//  for (let i = 0; i < recordIds.length; i++) { 
//  if (recordIds[i] % 2 !== 0) { 
//  recordIds.splice(i, 1); 
//  } 
//  } 
//  return recordIds; 
// } 

// // EXPECTED: [4, 6, 10] 
// // ACTUAL: [3, 4, 6, 9, 10] 


/* TASK 1: DEBUGGER PROOF
Using the VS Code Debugger, I set a breakpoint at the 'if' condition.
At i = 0, the value 1 was spliced. 
The debugger showed the array shift, moving the value 3 into index 0.
However, the loop then incremented i to 1.
This caused the pointer to land on 4, skipping the 3 entirely.
*/

/* TASK 2: EXPLANATION
1. Observation: The logic first skipped the number 3 at index 0.
2. The Why: Removing an item shortens the array. The next item slides left 
   into the current index, but the loop counter moves right, jumping over it.
3. The Fixes: (See code below)
*/

// FIX 1: Backward Loop (Mutation)
function cleanDatabaseMutation(recordIds) {
    for (let i = recordIds.length - 1; i >= 0; i--) {
        if (recordIds[i] % 2 !== 0) {
            recordIds.splice(i, 1);
        }
    }
    return recordIds;
}

// FIX 2: Filter Method (Immutable)
function cleanDatabaseImmutable(recordIds) {
    return recordIds.filter(id => id % 2 === 0);
}

// Verification
const data = [1, 3, 4, 6, 7, 9, 10];
console.log("Fixed List:", cleanDatabaseMutation([...data]));