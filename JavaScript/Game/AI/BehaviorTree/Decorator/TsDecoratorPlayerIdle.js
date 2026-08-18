"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
TimeUtil_1 = require("../../../Common/TimeUtil");
class TsDecoratorPlayerIdle extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.IdleTimeThreshold = 0;
        this.TsIdleTimeThreshold = 0
    }
    Constructor()
    {
        this.TsIdleTimeThreshold = 0
    }
    InitTsVariables()
    {
        this.TsIdleTimeThreshold && !GlobalData_1.GlobalData.IsPlayInEditor || (this.TsIdleTimeThreshold = this.IdleTimeThreshold * TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    PerformConditionCheckAI(e, r)
    {
        return this.InitTsVariables(), (ModelManager_1.ModelManager.IdlePerformModel?.GetIdleTime() ?? 0) >= this.TsIdleTimeThreshold
    }
}
exports.default = TsDecoratorPlayerIdle;
//# sourceMappingURL=TsDecoratorPlayerIdle.js.map
