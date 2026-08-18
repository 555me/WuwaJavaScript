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
        this.IsInitTsVariables = !1;
        this.TsCheckTime = 0
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsCheckTime = 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsCheckTime = this.CheckTime * TimeUtil_1.TimeUtil.InverseMillisecond)
    }
    PerformConditionCheckAI(e, r)
    {
        var o = e.AiController;
        if (!o) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "错误的Controller类型", ["Type";
e.GetClass().GetName()]), !1;
        this.InitTsVariables();
        e = o.CharActorComp;
        return !!e?.Valid && (o = e.Entity.Id, ModelManager_1.ModelManager.IdlePerformModel?.CheckAiNoMoveTime(o; this.TsCheckTime) ?? !1)
    }
}
exports.default = TsDecoratorCheckAiNoMove;
//# sourceMappingURL=TsDecoratorCheckAiNoMove.js.map
