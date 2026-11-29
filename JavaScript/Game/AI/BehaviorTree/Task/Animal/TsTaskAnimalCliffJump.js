"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskAnimalCliffJump extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.TakeoffEntityKey = "CliffJumpTakeoff";
        this.LandEntityKey = "CliffJumpLand";
        this.Montage = void 0;
        this.RiseHeight = 150;
        this.RiseDuration = 0;
        this.LandLeadTime = 0;
        this.Gravity = 1960;
        this.CheckTrajectory = !0
    }
    Constructor()
    {
        super.Constructor()
    }
    ReceiveExecuteAI(s, e)
    {}
    ReceiveTickAI(s, e, t)
    {}
}
exports.default = TsTaskAnimalCliffJump;
//# sourceMappingURL=TsTaskAnimalCliffJump.js.map
