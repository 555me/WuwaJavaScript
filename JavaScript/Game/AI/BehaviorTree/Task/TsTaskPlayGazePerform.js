"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
Global_1 = require("../../../Global");
GlobalData_1 = require("../../../GlobalData");
GravityUtils_1 = require("../../../Utils/GravityUtils");
TsAiController_1 = require("../../Controller/TsAiController");
TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase");
TURN_PERFORM_ANGLE_THRESHOLD = 90;
class TsTaskPlayGazePerform extends TsTaskAbortImmediatelyBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.PerceptionMontage = void 0;
        this.TurnPerformLeft90 = void 0;
        this.TurnPerformLeft180 = void 0;
        this.TurnPerformRight90 = void 0;
        this.TurnPerformRight180 = void 0;
        this.IsInitTsVariables = !1;
        this.TsPerceptionMontage = "";
        this.TsTurnPerformLeft90 = "";
        this.TsTurnPerformLeft180 = "";
        this.TsTurnPerformRight90 = "";
        this.TsTurnPerformRight180 = "";
        this.CustomActionComp = void 0;
        this.AiActorComp = void 0;
        this.IsTaskRunning = !1;
        this.EndForward = void 0;
        this.OnPerceptionFinished = () =>
        {
            this.IsTaskRunning && this.EnqueueTurnPerform()
        };
        this.OnTurnPerformFinished = () =>
        {
            this.IsTaskRunning && this.Finish(!0)
        }
    }
    Constructor()
    {
        super.Constructor();
        this.IsInitTsVariables = !1;
        this.TsPerceptionMontage = "";
        this.TsTurnPerformLeft90 = "";
        this.TsTurnPerformLeft180 = "";
        this.TsTurnPerformRight90 = "";
        this.TsTurnPerformRight180 = "";
        this.CustomActionComp = void 0;
        this.AiActorComp = void 0;
        this.IsTaskRunning = !1;
        this.EndForward = void 0;
        this.OnPerceptionFinished = () =>
        {
            this.IsTaskRunning && this.EnqueueTurnPerform()
        };
        this.OnTurnPerformFinished = () =>
        {
            this.IsTaskRunning && this.Finish(!0)
        }
    }
    InitTsVariables()
    {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0; this.TsPerceptionMontage = this.PerceptionMontage?.ToAssetPathName() ?? ""; this.TsTurnPerformLeft90 = this.TurnPerformLeft90?.ToAssetPathName() ?? ""; this.TsTurnPerformLeft180 = this.TurnPerformLeft180?.ToAssetPathName() ?? ""; this.TsTurnPerformRight90 = this.TurnPerformRight90?.ToAssetPathName() ?? ""; this.TsTurnPerformRight180 = this.TurnPerformRight180?.ToAssetPathName() ?? "")
    }
    ReceiveExecuteAI(t, i)
    {
        this.InitTsVariables();
        var s, h, e;
        o = this.GetAiController(t);
        o ? (s = (o = o.CharActorComp)?.Entity, o?.Valid && s && (h = s.GetComponent(32); this.CheckCustomActionComp(s.Id, h)) && (e = s.GetComponent(196); this.CheckAnimationComp(s.Id, e?.Valid ?? !1)) ? (this.AiActorComp = o; this.CustomActionComp = h; this.IsTaskRunning = !0; this.HasMontage(this.TsPerceptionMontage) ? h.AddCustomPlayMontage(this.TsPerceptionMontage, void 0, void 0, void 0; this.OnPerceptionFinished) : this.EnqueueTurnPerform()) : this.Finish(!1)) : (this.LogInvalidController(t); this.Finish(!1))
    }
    OnAbort()
    {
        this.IsTaskRunning = !1;
        this.CustomActionComp?.AbortAllAction(!1)
    }
    OnClear()
    {
        this.CustomActionComp = void 0;
        this.AiActorComp = void 0;
        this.IsTaskRunning = !1;
        this.EndForward?.Reset()
    }
    EnqueueTurnPerform()
    {
        var t;
        this.IsTaskRunning && (t = this.SelectTurnPerformPath(); this.HasMontage(t) ? (this.UpdateFacingToPlayer(); this.CustomActionComp?.AddCustomPlayMontage(t, void 0, void 0, void 0; this.OnTurnPerformFinished)) : this.Finish(!0))
    }
    SelectTurnPerformPath()
    {
        var t;
        i = this.AiActorComp;
        s = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return i?.Valid && s?.Valid && (t = Vector_1.Vector.Create(), s.ActorLocationProxy.Subtraction(i.ActorLocationProxy, t); t.Z = 0, t.Normalize(MathUtils_1.MathUtils.SmallNumber)) ? (i = (s = GravityUtils_1.GravityUtils.GetAngleOffsetInGravityForActor(i, i.ActorForwardProxy, t)) < 0, Math.abs(s) >= TURN_PERFORM_ANGLE_THRESHOLD ? i ? this.TsTurnPerformLeft180 : this.TsTurnPerformRight180 : i ? this.TsTurnPerformLeft90 : this.TsTurnPerformRight90) : ""
    }
    UpdateFacingToPlayer()
    {
        var t = this.AiActorComp;
        i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        t?.Valid && i?.Valid && (this.EndForward || (this.EndForward = Vector_1.Vector.Create()), i.ActorLocationProxy.Subtraction(t.ActorLocationProxy; this.EndForward); this.EndForward.Z = 0; this.EndForward.Normalize(MathUtils_1.MathUtils.SmallNumber)) && t.SetInputFacing(this.EndForward, !0)
    }
    HasMontage(t)
    {
        return 0 < t.length
    }
    GetAiController(t)
    {
        return t instanceof TsAiController_1.default ? t.AiController : void 0
    }
    LogInvalidController(t)
    {
        Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "错误的Controller类型", ["Type", t?.GetClass().GetName() ?? "undefined"])
    }
    CheckCustomActionComp(t, i)
    {
        return !!i?.Valid || (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "播放注视表演失败，缺少定制行为组件", ["EntityId", t]), !1)
    }
    CheckAnimationComp(t, i)
    {
        return !!i || (Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 106, "播放注视表演失败，缺少动画组件", ["EntityId", t]), !1)
    }
}
exports.default = TsTaskPlayGazePerform;
//# sourceMappingURL=TsTaskPlayGazePerform.js.map
