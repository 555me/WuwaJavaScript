"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.HurtCapability = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
QueryTypeDefine_1 = require("../../../../../../Core/Define/QueryTypeDefine");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
Vector_1 = require("../../../../../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../../../../../Core/Utils/TraceElementCommon");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
GlobalData_1 = require("../../../../../GlobalData");
ModelManager_1 = require("../../../../../Manager/ModelManager");
WuWaGoGlobal_1 = require("../../../WuWaGoGlobal");
WuWaGoUtil_1 = require("../../../WuWaGoUtil");
CapabilityBase_1 = require("./CapabilityBase");
sectionLoop = new UE.FName("Loop");
sectionFall = new UE.FName("End");
FALLBACK_FALL_SPEED = 200;
GROUND_TRACE_START_OFFSET = 50;
GROUND_TRACE_END_OFFSET = -5e3;
SECTION_POLL_INTERVAL_MS = TimerSystem_1.MIN_TIME;
MS_PER_SECOND = 1e3;
class HurtCapability extends CapabilityBase_1.CapabilityBase
{
    async TakeAttack(e, t)
    {
        var i;
        this.Role.IsDead || (i = !this.Role.IsDead; this.Role.SetHp(0); i = i && this.Role.IsDead, e && await this.ed0(), i && (this.eZ0(), await this.td0(t), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnWuWaGoRoleDead; this.Role.Id)))
    }
    async ed0()
    {
        var e = WuWaGoUtil_1.WuWaGoUtil.PickRandomMontage(WuWaGoGlobal_1.WuWaGoGlobal.GetRoleBeHitAnimations(this.RoleType));
        e && await WuWaGoUtil_1.WuWaGoUtil.PlayMontageOnActor(this.Role, e)
    }
    async td0(e)
    {
        e?.IsValid() ? await WuWaGoUtil_1.WuWaGoUtil.PlayMontageOnActor(this.Role, e) : 0 !== (e = WuWaGoGlobal_1.WuWaGoGlobal.GetRoleDeathAnimations(this.RoleType)).length && ("AircraftSoldiers" === this.RoleType && this.Role.IsClimbing && 1 < e.length && e[1]?.IsValid() ? await this.Yfv(e[1]) : (e = e[0])?.IsValid() && await WuWaGoUtil_1.WuWaGoUtil.PlayMontageOnActor(this.Role, e))
    }
    async Yfv(o)
    {
        const _ = WuWaGoUtil_1.WuWaGoUtil.GetActorAnimInstance(this.Role, "PerformClimbDeathSequence");
        if (_)
        {
            _.bIdleThreeState = !1;
            this.Role.SetIsClimbing(!1);
            var i = _.RootMotionMode;
            _.SetRootMotionMode(1);
            const l = this.zfv();
            if (void 0 === l && Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "ClimbDeath:地面 trace 未命中，跳过 Loop 下落直接播完", ["roleId";
this.Role.Id]), _.Montage_Play(o, WuWaGoUtil_1.WuWaGoUtil.GetMontagePlayRate()) <= 0) Log_1.Log.CheckError() && Log_1.Log.Error("WuWaGo", 19, "ClimbDeath:Montage_Play 返回长度<=0，未播放", ["montage";
o.GetName()]);
            _.SetRootMotionMode(i);
            else
            {
                let t = void 0 === l ? 2 : 0;
                r = !1;
                var a = new Promise(i =>
                {
                    if (void 0 === l) _.Montage_JumpToSection(sectionFall, o), i();
                    else
                    {
                        const a = (e, t) =>
                        {
                            e !== o || r || (r = !0, _.OnMontageEnded.Remove(a), i())
                        };
                        _.OnMontageEnded.Add(a)
                    }
                });
                let e = TimerSystem_1.TimerSystem.Forever(e =>
                {
                    2 !== t && (t = this.Jfv(_, o, l, e, t))
                }, SECTION_POLL_INTERVAL_MS, 1, void 0, "WuWaGo.ClimbDeathTick");
                try
                {
                    await a
                }
                finally
                {
                    t = 2, e?.Valid() && e.Remove();
                    e = void 0;
                    _.SetRootMotionMode(i);
                    a = this.Role.CharacterMovement;
                    a?.IsValid() && 5 === a.MovementMode && a.SetMovementMode(1, 0)
                }
            }
        }
    }
    Jfv(e, t, i, a, r)
    {
        var o = this.Role.GetWorldLocation();
        if (!o) return r;
        switch (r)
        {
            case 0:
                return e.Montage_GetCurrentSection(t).op_Equality(sectionLoop) ? 1 : r;
            case 1:
                if (void 0 !== i)
                {
                    var _ = WuWaGoGlobal_1.WuWaGoGlobal.Setting?.CharacterMoveSpeed;
                    _ = (void 0 !== _ && 0 < _ ? _ : FALLBACK_FALL_SPEED) * WuWaGoUtil_1.WuWaGoUtil.GetMontagePlayRate() * a / MS_PER_SECOND;
                    _ = o.Z - _;
                    if (_ <= i) return HurtCapability.Zfv.Set(o.X, o.Y, i);
                    this.Role.SetActorWorldLocation(HurtCapability.Zfv), e.Montage_JumpToSection(sectionFall, t), 2;
                    HurtCapability.Zfv.Set(o.X, o.Y, _);
                    this.Role.SetActorWorldLocation(HurtCapability.Zfv)
                }
                return r;
            default:
                return r
        }
    }
    zfv()
    {
        var e = this.Role.GetWorldLocation();
        if (e)
        {
            var t = ModelManager_1.ModelManager.TraceElementModel;
            i = GlobalData_1.GlobalData.World;
            a = this.Role.GetActorAsObject();
            if (t && i && a?.IsValid())
            {
                t = t.GetTraceTypeElement(UE.TraceLineElement.StaticClass(), QueryTypeDefine_1.KuroTraceTypeQuery.IkGround, i, !1, !0);
                if (t.ActorsToIgnore.Add(a), HurtCapability.Zfv.Set(e.X, e.Y, e.Z + GROUND_TRACE_START_OFFSET), TraceElementCommon_1.TraceElementCommon.SetStartLocation(t, HurtCapability.Zfv), HurtCapability.Zfv.Set(e.X, e.Y, e.Z + GROUND_TRACE_END_OFFSET), TraceElementCommon_1.TraceElementCommon.SetEndLocation(t, HurtCapability.Zfv), TraceElementCommon_1.TraceElementCommon.LineTrace(t, "WuWaGo.ClimbDeath.Ground"))
                {
                    var r = t.HitResult;
                    if (r)
                    {
                        var o = r.Actors.Num();
                        for (let e = 0; e < o; e++)
                        {
                            var _ = r.Actors.Get(e);
                            if (_?.IsValid() && _.IsA(UE.BP_WuWaGo_LandBox_C.StaticClass())) return r.ImpactPointZ_Array.Get(e) + this.Role.GetCapsuleHalfHeight()
                        }
                    }
                }
            }
        }
    }
    eZ0()
    {
        return "AircraftSoldiers" === this.RoleType
    }
}(exports.HurtCapability = HurtCapability).Zfv = Vector_1.Vector.Create();
//# sourceMappingURL=HurtCapability.js.map
