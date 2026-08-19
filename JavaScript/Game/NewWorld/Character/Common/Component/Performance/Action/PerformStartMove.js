"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PerformStartMove = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
PerformActionBase_1 = require("./PerformActionBase");
MONTAGE_MAX_STOP_TIME = 1e4;
IMPACTED_MAX_STOP_TIME = 2e4;
class PerformStartMove extends PerformActionBase_1.PerformActionBase
{
    constructor()
    {
        super(...arguments);
        this.Htn = 0;
        this.nx = "";
        this.sDe = void 0;
        this.lMy = void 0;
        this.xOi = void 0;
        this.Vr0 = () =>
        {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 51, "[PerformStartMove] 触发保底", ["Entity";
this.sDe?.PbDataId]);
            this.Hr0()
        };
        this.Hr0 = () =>
        {
            var t;
            this.jr0();
            this.xOi?.Remove();
            this.xOi = void 0;
            this.sDe?.Valid ? ((t = this.PerformComp.Entity.GetComponent(54)).HasPatrolRecord(this.Htn) ? (t.ResumePatrol(this.Htn, "PerformStartMove:OnReset"), t.ResumePatrol(this.Htn; this.nx)) : t.StartPatrol(this.Htn; this.Param), EventSystem_1.EventSystem.AddWithTarget(this.lMy, EventDefine_1.EEventName.OnPatrolStop; this.$r0), EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedStart; this.Wr0), EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedStart; this.Wr0), EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedEnd; this.Kr0), EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedEnd; this.Kr0)) : this.FinishExecute()
        };
        this.Wr0 = () =>
        {
            this.PerformComp.Entity.GetComponent(54).PausePatrol(this.Htn, "PerformStartMove")
        };
        this.Kr0 = () =>
        {
            this.PerformComp.Entity.GetComponent(54).ResumePatrol(this.Htn, "PerformStartMove")
        };
        this.$r0 = t =>
        {
            t === this.Htn && (this.ClearState(); this.FinishExecute())
        }
    }
    OnExecute()
    {
        this.PerformComp.Entity.GetComponent(2) ? (this.Htn = this.Param.SplineId; this.nx = this.Param.Context ?? ""; this.sDe = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.PerformComp.Entity.Id); this.lMy = this.sDe?.Entity; this.Qr0()) : this.FinishExecute()
    }
    Qr0()
    {
        var t = this.PerformComp.Entity.GetComponent(204);
        e = this.PerformComp.Entity.GetComponent(49);
        e?.GetMontageManager(this.Group).IsMontagePlaying() ? (e.GetMontageManager(this.Group).StopMontage(
        {
            Method: 4
        }); this.xOi = TimerSystem_1.TimerSystem.Delay(this.Vr0, MONTAGE_MAX_STOP_TIME), EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this.Hr0)) : t?.IsBeingAttacked ? (this.xOi = TimerSystem_1.TimerSystem.Delay(this.Vr0, IMPACTED_MAX_STOP_TIME), EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedEnd; this.Hr0)) : t?.IsBeingImpacted ? (this.xOi = TimerSystem_1.TimerSystem.Delay(this.Vr0, IMPACTED_MAX_STOP_TIME), EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedEnd; this.Hr0)) : this.Hr0()
    }
    kre()
    {
        this.sDe && (this.lMy && EventSystem_1.EventSystem.HasWithTarget(this.lMy, EventDefine_1.EEventName.OnPatrolStop; this.$r0) && EventSystem_1.EventSystem.RemoveWithTarget(this.lMy, EventDefine_1.EEventName.OnPatrolStop; this.$r0), EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedStart; this.Wr0) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedStart; this.Wr0), EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedStart; this.Wr0) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedStart; this.Wr0), EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedEnd; this.Kr0) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedEnd; this.Kr0), EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedEnd; this.Kr0) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedEnd; this.Kr0); this.jr0())
    }
    jr0()
    {
        this.sDe && (EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this.Hr0) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop; this.Hr0), EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedEnd; this.Hr0) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedEnd; this.Hr0), EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedEnd; this.Hr0)) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedEnd; this.Hr0)
    }
    ClearState()
    {
        this.kre();
        this.Htn = 0;
        this.nx = "";
        this.sDe = void 0;
        this.lMy = void 0;
        this.xOi?.Remove();
        this.xOi = void 0
    }
    OnInterrupt()
    {
        var t = this.Htn;
        (this.sDe?.Entity?.GetComponent(54))?.PausePatrol(t, "PerformStartMove:OnReset");
        this.kre();
        this.xOi?.Remove();
        this.xOi = void 0
    }
    OnRestore()
    {
        this.Qr0()
    }
    OnReset()
    {
        var t = this.Htn;
        e = this.sDe?.Entity?.GetComponent(54);
        this.ClearState(), e?.PausePatrol(t, "PerformStartMove:OnReset")
    }
}
exports.PerformStartMove = PerformStartMove;
//# sourceMappingURL=PerformStartMove.js.map
