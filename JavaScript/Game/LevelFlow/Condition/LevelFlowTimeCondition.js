"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.LevelFlowTimeCondition = void 0;
const LevelFlowConditionBase_1 = require("./LevelFlowConditionBase");
class LevelFlowTimeCondition extends LevelFlowConditionBase_1.LevelFlowConditionBase
{

    constructor()
    {

        super(...arguments);
        this.DXd = 0;
        this.Cce = 0
    }
    Init(e)
    {

        this.DXd = e;
        this.Cce = 0
    }
    OnTick(e)
    {

        this.Cce += e;
        this.Cce >= this.DXd && this.FinishExecute(!0)
    }
}
exports.LevelFlowTimeCondition = LevelFlowTimeCondition;
//# sourceMappingURL=LevelFlowTimeCondition.js.map
