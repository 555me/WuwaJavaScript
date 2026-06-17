"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PerformStartMove = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    PerformActionBase_1 = require("./PerformActionBase"),
    MONTAGE_MAX_STOP_TIME = 1e4,
    IMPACTED_MAX_STOP_TIME = 2e4;
class PerformStartMove extends PerformActionBase_1.PerformActionBase {
    constructor() {
        super(...arguments), this.Htn = 0, this.nx = "", this.sDe = void 0, this.xOi = void 0, this.Gr0 =
    () => {
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 50, "[PerformStartMove] 触发保底", ["Entity",
                this.sDe?.PbDataId
            ]), this.Or0()
        }, this.Or0 = () => {
            var t;
            this.Fr0(), this.xOi?.Remove(), this.xOi = void 0, this.sDe?.Valid ? ((t = this.PerformComp
                        .Entity.GetComponent(53))
                    .HasPatrolRecord(this.Htn) ? (t.ResumePatrol(this.Htn, "PerformStartMove:OnReset"), t
                        .ResumePatrol(this.Htn, this.nx)) : t.StartPatrol(this.Htn, this.Param),
                    EventSystem_1.EventSystem.AddWithTarget(this.sDe.Entity, EventDefine_1.EEventName
                        .OnPatrolStop, this.Nr0), EventSystem_1.EventSystem.AddWithTarget(this.sDe,
                        EventDefine_1.EEventName.OnNpcBeenAttackedStart, this.Vr0), EventSystem_1
                    .EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedStart,
                        this.Vr0), EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1
                        .EEventName.OnNpcBeenAttackedEnd, this.Hr0), EventSystem_1.EventSystem
                    .AddWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedEnd, this.Hr0)) :
                this.FinishExecute()
        }, this.Vr0 = () => {
            this.PerformComp.Entity.GetComponent(53)
                .PausePatrol(this.Htn, "PerformStartMove")
        }, this.Hr0 = () => {
            this.PerformComp.Entity.GetComponent(53)
                .ResumePatrol(this.Htn, "PerformStartMove")
        }, this.Nr0 = t => {
            t === this.Htn && (this.ClearState(), this.FinishExecute())
        }
    }
    OnExecute() {
        this.PerformComp.Entity.GetComponent(2) ? (this.Htn = this.Param.SplineId, this.nx = this.Param
            .Context ?? "", this.sDe = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this
                .PerformComp.Entity.Id), this.jr0()) : this.FinishExecute()
    }
    jr0() {
        var t = this.PerformComp.Entity.GetComponent(203),
            e = this.PerformComp.Entity.GetComponent(49);
        e?.MontageManager.IsMontagePlaying() ? (e.MontageManager.StopMontage({
                    Method: 4
                }), this.xOi = TimerSystem_1.TimerSystem.Delay(this.Gr0, MONTAGE_MAX_STOP_TIME), EventSystem_1
                .EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.PerformMontageStop, this.Or0)) : t
            ?.IsBeingAttacked ? (this.xOi = TimerSystem_1.TimerSystem.Delay(this.Gr0, IMPACTED_MAX_STOP_TIME),
                EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedEnd,
                    this.Or0)) : t?.IsBeingImpacted ? (this.xOi = TimerSystem_1.TimerSystem.Delay(this.Gr0,
                IMPACTED_MAX_STOP_TIME), EventSystem_1.EventSystem.AddWithTarget(this.sDe, EventDefine_1
                .EEventName.OnNpcBeenImpactedEnd, this.Or0)) : this.Or0()
    }
    kre() {
        this.sDe?.Valid && (EventSystem_1.EventSystem.HasWithTarget(this.sDe.Entity, EventDefine_1.EEventName
                .OnPatrolStop, this.Nr0) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe.Entity,
                EventDefine_1.EEventName.OnPatrolStop, this.Nr0), EventSystem_1.EventSystem.HasWithTarget(
                this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedStart, this.Vr0) && EventSystem_1
            .EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedStart, this
                .Vr0), EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName
                .OnNpcBeenImpactedStart, this.Vr0) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe,
                EventDefine_1.EEventName.OnNpcBeenImpactedStart, this.Vr0), EventSystem_1.EventSystem
            .HasWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedEnd, this.Hr0) &&
            EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName
                .OnNpcBeenAttackedEnd, this.Hr0), EventSystem_1.EventSystem.HasWithTarget(this.sDe,
                EventDefine_1.EEventName.OnNpcBeenImpactedEnd, this.Hr0) && EventSystem_1.EventSystem
            .RemoveWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedEnd, this.Hr0), this.Fr0()
            )
    }
    Fr0() {
        this.sDe?.Valid && (EventSystem_1.EventSystem.HasWithTarget(this.sDe, EventDefine_1.EEventName
                    .PerformMontageStop, this.Or0) && EventSystem_1.EventSystem.RemoveWithTarget(this.sDe,
                    EventDefine_1.EEventName.PerformMontageStop, this.Or0), EventSystem_1.EventSystem
                .HasWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenAttackedEnd, this.Or0) &&
                EventSystem_1.EventSystem.RemoveWithTarget(this.sDe, EventDefine_1.EEventName
                    .OnNpcBeenAttackedEnd, this.Or0), EventSystem_1.EventSystem.HasWithTarget(this.sDe,
                    EventDefine_1.EEventName.OnNpcBeenImpactedEnd, this.Or0)) && EventSystem_1.EventSystem
            .RemoveWithTarget(this.sDe, EventDefine_1.EEventName.OnNpcBeenImpactedEnd, this.Or0)
    }
    ClearState() {
        this.kre(), this.Htn = 0, this.nx = "", this.sDe = void 0, this.xOi?.Remove(), this.xOi = void 0
    }
    OnInterrupt() {
        var t = this.Htn;
        (this.sDe?.Entity?.GetComponent(53))
        ?.PausePatrol(t, "PerformStartMove:OnReset"), this.kre(), this.xOi?.Remove(), this.xOi = void 0
    }
    OnRestore() {
        this.jr0()
    }
    OnReset() {
        var t = this.Htn,
            e = this.sDe?.Entity?.GetComponent(53);
        this.ClearState(), e?.PausePatrol(t, "PerformStartMove:OnReset")
    }
}
exports.PerformStartMove = PerformStartMove;
//# sourceMappingURL=PerformStartMove.js.map
