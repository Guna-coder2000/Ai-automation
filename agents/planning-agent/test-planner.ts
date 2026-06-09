
// requirements here 
import { Planner } from "./planner";

const planner = new Planner();

const plan = planner.createPlan(`
Open https://mbr.vtriom.com/login
Enter Username = gunashekar@forgebyte.ai
Enter Password = sekhar@123
Click Login 
Verify company 
`);

console.log(JSON.stringify(plan, null, 2));