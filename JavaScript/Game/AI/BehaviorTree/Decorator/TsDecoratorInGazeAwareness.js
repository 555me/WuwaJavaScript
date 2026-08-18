"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
TimeUtil_1 = require("../../../Common/TimeUtil");
GlobalData_1 = require("../../../GlobalData");
ModelManager_1 = require("../../../Manager/ModelManager");
class TsDecoratorInGazeAwareness extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.GazeTime = 0;
        this.IsInitTsVariables = !1;
        this.TsGazeTime = 0
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsGazeTime = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsGazeTime = this.GazeTime * TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    PerformConditionCheckAI(e, r)
    {
        var t = e.AiController;
        if (!t) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1;
        this.InitTsVariables();
        e = t.CharActorComp;
        return !!e?.Valid && !!(t = ModelManager_1.ModelManager.IdlePerformModel) && t.CheckGazeAwarenessByEntityId(e.Entity.Id; this.TsGazeTime)
    }
}
exports.default = TsDecoratorInGazeAwareness;
//# sourceMappingURL=TsDecoratorInGazeAwareness.js.map
