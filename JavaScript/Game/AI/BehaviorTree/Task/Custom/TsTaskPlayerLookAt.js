"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskPlayerLookAt extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.Enable = !0;
        this.TargetBlackboardKey = "";
        this.Location = void 0
    }
    Constructor()
    {
        super.Constructor()
    }
    ReceiveExecuteAI(e, s)
    {}
}
exports.default = TsTaskPlayerLookAt;
//# sourceMappingURL=TsTaskPlayerLookAt.js.map
