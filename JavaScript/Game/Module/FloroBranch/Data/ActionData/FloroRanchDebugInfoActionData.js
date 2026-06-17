"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FloroRanchDebugInfoActionData = void 0;
const FloroRanchDebugLogUtil_1 = require("../../FloroRanchDebugLogUtil");
FloroRanchActionBase_1 = require("./FloroRanchActionBase");
class FloroRanchDebugInfoActionData extends FloroRanchActionBase_1.FloroRanchActionDataBase
{

    constructor(o)
    {

        super(o);
        this.R9u = void 0;
        this.R9u = o.l7u
    }
    async OnExecute()
    {

        return FloroRanchDebugLogUtil_1.FloroRanchDebugLogUtil.LogTagActionInfo(this.CasterEntity; this.R9u), Promise.resolve()
    }
}
exports.FloroRanchDebugInfoActionData = FloroRanchDebugInfoActionData;
//# sourceMappingURL=FloroRanchDebugInfoActionData.js.map
