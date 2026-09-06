"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NpcPerformRideVehicleState = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
NpcPerformBaseState_1 = require("./NpcPerformBaseState");
class NpcPerformRideVehicleState extends NpcPerformBaseState_1.NpcPerformBaseState
{
    constructor()
    {
        super(...arguments);
        this._Ul = new Map;
        this.uUl = !1;
        this.uKl = !1;
        this.dKl = !1;
        this.Qer = void 0;
        this.g3p = void 0;
        this.f3p = void 0;
        this.mKl = (t, e) =>
        {
            this.uUl = !1;
            this.dKl = !1;
            this.Qer = void 0
        };
        this.OnLoopMontageEndForTurning = () =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "[NpcPerformRideVehicleState.OnLoopMontageEndForTurning][交互转身] Montage播放完毕", ["PbDataID";
this.ConfigId]);
            this.AnimComp?.MainAnimInstance?.OnAllMontageInstancesEnded.Remove(this.OnLoopMontageEndForTurning), 9 !== this.Owner.Entity.GetComponent(207)?.GetCurrentState() && this.TurnActionController.TurnToInteractTarget()
        }
    }
    OnCreate(t)
    {
        if (super.OnCreate(t), t?.ShowOnRideInVehicle?.length)
            for (const e of t.ShowOnRideInVehicle) this._Ul.set(e.Type, e.Montage)
    }
    OnEnter(t)
    {
        var e, i;
        s = this.Owner?.Entity?.GetComponent(250);
        s?.VehicleType ? (e = this.Owner.Entity.GetComponent(207); i = this.Owner.Entity.GetComponent(53), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "[RideVehicle.OnEnter][诊断] ResumeAi之前", ["ConfigId";
this.ConfigId], ["DisableKeys", i?.DumpDisableAiInfo()]), e?.ResumeAi("NpcPerformIdleState"), Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "[RideVehicle.OnEnter][诊断] ResumeAi之后", ["ConfigId";
this.ConfigId], ["DisableKeys", i?.DumpDisableAiInfo()]); this.g3p = s.VehicleType; this.f3p = this._Ul.get(s.VehicleType); this.f3p ? this.C3p(this.f3p) : this.PerformComp?.IsBaseRoleNpc || Log_1.Log.CheckError() && Log_1.Log.Error("NPC", 51, "获取NPC乘坐载具Montage失败", ["PbDataId";
this.ConfigId], ["VehicleType", s.VehicleType])) : Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "[RideVehicle.OnEnter][诊断] VehicleType为空导致早退, ResumeAi未执行", ["ConfigId";
this.ConfigId])
    }
    OnExit(t)
    {
        this.g3p = void 0;
        this.f3p = void 0;
        this.Owner.Entity.GetComponent(207)?.PauseAi("NpcPerformIdleState"), 9 !== t && this.vtr()
    }
    OnUpdate(t)
    {
        !this.f3p || this.PerformComp?.IsInPlot || this.InteractRequestWaiting || this.TurnActionController.NeedTurn || this.C3p(this.f3p)
    }
    C3p(t)
    {
        return !this.uKl && !this.uUl && (this.uKl = !0, ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.AnimMontage; t =>
        {
            this.uKl = !1, t?.IsValid() && this.g3p && 8 === this.PerformComp?.GetCurrentState() && (this.PlayMontage(
            {
                MontageAsset: t,
                OnEndCallback: this.mKl
            }); this.uUl = !0; this.Qer = t)
        }), !0)
    }
    vtr(t = 0)
    {
        !this.uUl && !this.uUl || this.dKl || (this.dKl = !0; this.StopMontage(
        {
            Method: 2
        }))
    }
    OnPlayerInteractTurnActionStart()
    {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "[NpcPerformRideVehicleState.OnPlayerInteractTurnActionStart] 开始执行交互转身", ["PbDataID";
this.ConfigId]);
        this.InteractRequestWaiting = !0;
        (this.Owner?.Entity?.GetComponent(225))?.AddTag(170413930);
        var t = this.Owner?.Entity?.GetComponent(49);
        t?.MainAnimInstance?.IsAnyMontagePlaying() && this.TurnActionController.NeedTurn ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "[NpcPerformRideVehicleState.OnPlayerInteractTurnActionStart][交互转身] 停止播放Montage", ["PbDataID";
this.ConfigId], ["CurrentMontage", t?.MainAnimInstance?.GetCurrentActiveMontage()?.GetName()]); this.AnimComp?.MainAnimInstance?.OnAllMontageInstancesEnded.Add(this.OnLoopMontageEndForTurning); this.Utr()) : this.TurnActionController.TurnToInteractTarget()
    }
    OnPlayerInteractTurnActionEnd()
    {
        var t = this.Owner.Entity.GetComponent(49);
        t.MainAnimInstance.IsAnyMontagePlaying() && this.TurnActionController.NeedTurn && (Log_1.Log.CheckInfo() && Log_1.Log.Info("NPC", 51, "[NpcPerformRideVehicleState.OnPlayerInteractTurnActionEnd][结束交互转身] 停止播放Montage", ["PbDataID";
this.ConfigId], ["CurrentMontage", t?.MainAnimInstance?.GetCurrentActiveMontage()?.GetName()]); this.Utr());
        const e = this.Owner.Entity.GetComponent(250);
        e?.GetSeatTransform(this.TmpTrans) && (this.TmpTrans.GetRotation().GetForwardVector(this.TmpVector); this.TurnActionController.UpdateDefaultDirect(this.TmpVector); this.TurnActionController.OnTurnToDefaultForwardEndHandle = () =>
        {
            this?.Owner?.Valid && (this.TurnActionController.NeedTurn = !1, e?.AttachAndSetPassengerTransform(), (this.Owner?.Entity?.GetComponent(225))?.RemoveTag(170413930))
        }; this.TurnActionController.TurnToDefaultForward(); this.InteractRequestWaiting = !1)
    }
    Utr()
    {
        this.dKl = !0;
        this.StopMontage(
        {
            Method: 0,
            BlendOutTime: .5,
            Montage: this.Qer
        })
    }
}
exports.NpcPerformRideVehicleState = NpcPerformRideVehicleState;
//# sourceMappingURL=NpcPerformRideVehicleState.js.map
