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
class TsDecoratorCheckAiNoMove extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.CheckTime = 0;
        this.ShouldIgnoreNoMoveTimeWhenSitting = !1;
        this.IsInitTsVariables = !1;
        this.TsCheckTime = 0;
        this.TsResetConditionMask = 0
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsCheckTime = 0;
        this.TsResetConditionMask = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsCheckTime = this.CheckTime * TimeUtil_1.TimeUtil.InverseMillisecond; this.TsResetConditionMask = this.ShouldIgnoreNoMoveTimeWhenSitting ? 1 : 0)
    }
    PerformConditionCheckAI(e, t)
    {
        var r = e.AiController;
        if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1;
        this.InitTsVariables();
        e = r.CharActorComp;
        return !!e?.Valid && (r = e.Entity.Id, ModelManager_1.ModelManager.IdlePerformModel?.CheckAiNoMoveTime(r; this.TsCheckTime; this.TsResetConditionMask) ?? !1)
    }
}
exports.default = TsDecoratorCheckAiNoMove;
//# sourceMappingURL=TsDecoratorCheckAiNoMove.js.map
