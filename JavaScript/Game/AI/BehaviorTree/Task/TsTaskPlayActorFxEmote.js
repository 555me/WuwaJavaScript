"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Rotator_1 = require("../../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
class TsTaskPlayActorFxEmote extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.EffectBuffId = void 0;
        this.SocketName = "";
        this.RelativePosition = new UE.Vector;
        this.RelativeRotation = new UE.Rotator;
        this.Scale = new UE.Vector(1, 1, 1);
        this.IsInitTsVariables = !1;
        this.TsEffectBuffId = void 0;
        this.TsSocketName = "";
        this.TsRelativePosition = Vector_1.Vector.Create();
        this.TsRelativeRotation = Rotator_1.Rotator.Create();
        this.TsScale = Vector_1.Vector.Create(1, 1, 1)
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsEffectBuffId = void 0;
        this.TsRelativePosition = Vector_1.Vector.Create();
        this.TsRelativeRotation = Rotator_1.Rotator.Create();
        this.TsScale = Vector_1.Vector.Create(1, 1, 1)
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsEffectBuffId = this.EffectBuffId; this.TsSocketName = this.SocketName; this.TsRelativePosition.FromUeVector(this.RelativePosition); this.TsRelativeRotation.FromUeRotator(this.RelativeRotation); this.TsScale.FromUeVector(this.Scale); this.TsScale.IsZero() && (this.TsScale.Set(1, 1, 1), Log_1.Log.CheckInfo()) && Log_1.Log.Info("BehaviorTree", 105, "[TsTaskPlayActorFxEmote] Scale为零，兜底为单位缩放"))
    }
    ReceiveExecuteAI(t, e)
    {
        this.InitTsVariables();
        var s = t.AiController;
        s ? this.TsEffectBuffId ? (s = s.CharActorComp) ? (s = s.Entity.Id, ControllerHolder_1.ControllerHolder.ActorFxEmoteController.Play(s, Number(this.TsEffectBuffId); this.TsSocketName; this.TsRelativePosition; this.TsRelativeRotation; this.TsScale); this.FinishExecute(!0)) : this.FinishExecute(!1) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "[TsTaskPlayActorFxEmote] 未配置EffectBuffId"); this.FinishExecute(!1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 105, "[TsTaskPlayActorFxEmote] 错误的Controller类型", ["Type";
t.GetClass().GetName()]); this.FinishExecute(!1))
    }
}
exports.default = TsTaskPlayActorFxEmote;
//# sourceMappingURL=TsTaskPlayActorFxEmote.js.map
