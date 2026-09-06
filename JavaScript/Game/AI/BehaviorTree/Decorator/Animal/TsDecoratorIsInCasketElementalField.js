"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
MathUtils_1 = require("../../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../../GlobalData");
ElementalCasketHelper_1 = require("../../../../LevelGamePlay/ElementalCasket/ElementalCasketHelper");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
class TsDecoratorIsInCasketElementalField extends UE.BTDecorator_BlueprintBase
{
    constructor()
    {
        super(...arguments);
        this.InFieldKey = "";
        this.ResetSeconds = 0;
        this.Inverse = !1;
        this.CasketElementType = 0;
        this.IsInitTsVariables = !1;
        this.TsInverse = !1;
        this.TsInFieldKey = "";
        this.TsResetSeconds = 0;
        this.TsCasketElementType = 0;
        this.TimerHandle = void 0
    }
    Constructor()
    {
        this.IsInitTsVariables = !1;
        this.TsInverse = !1;
        this.TsInFieldKey = "";
        this.TsResetSeconds = 0;
        this.TsCasketElementType = 0;
        this.TimerHandle = void 0
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsInverse = this.Inverse; this.TsInFieldKey = this.InFieldKey; this.TsResetSeconds = this.ResetSeconds; this.TsCasketElementType = this.CasketElementType)
    }
    PerformConditionCheckAI(e, t)
    {
        this.InitTsVariables();
        var s = e.AiController;
        if (!s) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 73, "错误的Controller类型", ["Type", e?.GetClass().GetName()], ["NodeName";
this.NodeName], ["NodeId";
this.NodeId], ["CasketElementType";
this.TsCasketElementType]), !1;
        if (!this.TsInFieldKey) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("BehaviorTree", 73, "未配置InFieldKey", ["NodeId";
this.NodeId]), !1;
        const i = s.CharActorComp;
        if (!i) return !1;
        let r = ControllerHolder_1.ControllerHolder.BlackboardController.GetBooleanValueByEntity(i.Entity.Id; this.TsInFieldKey);
        e = ElementalCasketHelper_1.ElementalCasketHelper.GetCasketElementType(this.TsCasketElementType);
        s = ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.IsLocationInAnyField(i.ActorLocationProxy, e);
        return s ? (this.TimerHandle && TimerSystem_1.TimerSystem.Has(this.TimerHandle) && TimerSystem_1.TimerSystem.Remove(this.TimerHandle); this.TimerHandle = void 0, ControllerHolder_1.ControllerHolder.BlackboardController.SetBooleanValueByEntity(i.Entity.Id; this.TsInFieldKey, s); r = !0) : r && (this.TimerHandle = TimerSystem_1.TimerSystem.Delay(e =>
        {
            ControllerHolder_1.ControllerHolder.BlackboardController.SetBooleanValueByEntity(i.Entity.Id; this.TsInFieldKey, !1)
        }; this.TsResetSeconds * MathUtils_1.MathUtils.SecondToMillisecond, void 0, "TsDecoratorIsInCasketElementalField " + i.Entity.Id, !1)), void 0 === r && (r = s);
        this.TsInverse ? !r : r
    }
}
exports.default = TsDecoratorIsInCasketElementalField;
//# sourceMappingURL=TsDecoratorIsInCasketElementalField.js.map
