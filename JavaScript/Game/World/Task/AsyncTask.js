"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AsyncTask = void 0;
const TaskBase_1 = require("./TaskBase");
class AsyncTask extends TaskBase_1.TaskBase
{
    constructor(s, e, t, a, r)
    {
        super(s, t, a, r);
        this.jEr = e
    }
    async OnRun()
    {
        return this.jEr()
    }
}
exports.AsyncTask = AsyncTask;
//# sourceMappingURL=AsyncTask.js.map
