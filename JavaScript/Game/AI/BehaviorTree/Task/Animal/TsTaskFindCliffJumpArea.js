"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskFindCliffJumpArea extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.SearchRadius = 3e3;
        this.TakeoffEntityKey = "CliffJumpTakeoff";
        this.TargetLocationKey = "CliffJumpTarget";
        this.LandEntityKey = "CliffJumpLand"
    }
    Constructor()
    {
        super.Constructor()
    }
    ReceiveExecuteAI(e, s)
    {}
}
exports.default = TsTaskFindCliffJumpArea;
//# sourceMappingURL=TsTaskFindCliffJumpArea.js.map
