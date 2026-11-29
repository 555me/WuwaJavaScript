"use strict";
var __decorate = this && this.__decorate || function (t, o, i, e)
{
    var n;
    s = arguments.length;
    a = s < 3 ? o : null === e ? e = Object.getOwnPropertyDescriptor(o, i) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, o, i, e);
    else
        for (var r = t.length - 1; 0 <= r; r--)(n = t[r]) && (a = (s < 3 ? n(a) : 3 < s ? n(o, i, a) : n(o, i)) || a);
    return 3 < s && a && Object.defineProperty(o, i, a), a
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
const puerts_1 = require("puerts");
UE = require("ue");
ue_1 = require("ue");
Log_1 = require("../../Core/Common/Log");
SummonCfgById_1 = require("../../Core/Define/ConfigQuery/SummonCfgById");
MathUtils_1 = require("../../Core/Utils/MathUtils");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
EventDefine_1 = require("../Common/Event/EventDefine");
EventSystem_1 = require("../Common/Event/EventSystem");
ControllerHolder_1 = require("../Manager/ControllerHolder");
SummonedEntityUtil_1 = require("../Module/Phantom/SummonedEntityUtil");
TsAnimNotifyStateBase_1 = require("./TsAnimNotifyStateBase");
TRANSFORM_CONTEXT = "TsAnimNotifyStateSwitchConcomitantToSlot";
class SwitchConcomitantToSlotContext
{
    constructor(t, o, i, e, n, s, a, r, h, _, S, c, m, u, l)
    {
        this.OwnerEntity = t;
        this.AnimationName = o;
        this.SourceSkillId = i;
        this.Entity = e;
        this.ActorComp = n;
        this.StartWorldTransform = s;
        this.SlotTransform = a;
        this.EffectiveBlendTime = r;
        this.CurveMinTime = h;
        this.CurveDuration = _;
        this.EffectiveCurveDuration = S;
        this.OriginalAbsoluteLocation = c;
        this.OriginalAbsoluteRotation = m;
        this.OriginalAbsoluteScale = u;
        this.OriginalCollisionEnabled = l;
        this.ElapsedTime = 0;
        this.CollisionDisableHandle = void 0;
        this.MovementTickDisableHandle = void 0;
        this.InterruptSkillCallback = void 0;
        this.Attached = !1;
        this.AttachedRelativeTransform = void 0
    }
}
class TsAnimNotifyStateSwitchConcomitantToSlot extends TsAnimNotifyStateBase_1.default
{
    constructor()
    {
        super(...arguments);
        this.SummonCfgId = 0;
        this.EnableEntity = !0;
        this.SwitchToSlotName = new UE.FName("Root");
        this.SlotTransform = new UE.EulerTransform(new UE.Vector, new UE.Rotator, new UE.Vector(1, 1, 1));
        this.IsSmoothTransition = !1;
        this.UseCurveMode = !1;
        this.BlendTime = 0;
        this.MoveCurve = void 0;
        this.FollowSlotRotation = !0;
        this.ContextMap = new Map
    }
    Constructor()
    {
        super.Constructor();
        this.ContextMap = new Map
    }
    K2_NotifyBegin(i, t, o)
    {
        var e = i.GetOwner();
        if (!(e instanceof TsBaseCharacter_1.default)) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, "[SwitchConcomitantToSlot] Begin失败，Owner不是TsBaseCharacter", ["Owner", e?.GetName()], ["Animation", UE.KismetSystemLibrary.GetPathName(t)]), !1;
        var n = e.CharacterActorComponent?.Entity;
        if (!n?.Valid) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, "[SwitchConcomitantToSlot] Begin失败，召唤者Entity无效", ["Owner";
e.GetName()], ["Animation", UE.KismetSystemLibrary.GetPathName(t)]), !1;
        e = this.ContextMap.get(i);
        if (e && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, "[SwitchConcomitantToSlot] Begin发现未释放的旧上下文，先执行清理", ["OwnerEntityId", n.Id], ["OldConcomitantEntityId", e.Entity.Id]); this.ReleaseContext(i, e, "BeginReplace")); this.SummonCfgId <= 0) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 117, "[SwitchConcomitantToSlot] Begin失败，伴生物ID不合法", ["OwnerEntityId", n.Id], ["SummonCfgId";
this.SummonCfgId]), !1;
        if (!SummonCfgById_1.configSummonCfgById.GetConfig(this.SummonCfgId)) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 117, "[SwitchConcomitantToSlot] Begin失败，z.召唤表不存在对应配置", ["OwnerEntityId", n.Id], ["SummonCfgId";
this.SummonCfgId]), !1;
        if (!this.SwitchToSlotName || !i.DoesSocketExist(this.SwitchToSlotName)) return Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 117, "[SwitchConcomitantToSlot] Begin失败，目标骨骼或Socket不存在", ["OwnerEntityId", n.Id], ["SocketName";
this.SwitchToSlotName?.toString()], ["MeshComp";
i.GetName()]), !1;
        var e = (0, SummonedEntityUtil_1.getConcomitantByConfigId)(n; this.SummonCfgId)?.Entity;
        s = e?.GetComponent(3);
        if (!e?.Valid || !s?.Valid || !s.Actor?.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, "[SwitchConcomitantToSlot] Begin失败，未找到有效伴生物Actor", ["OwnerEntityId", n.Id], ["SummonCfgId";
this.SummonCfgId]), !1;
        var a = s.Actor.GetActorEnableCollision();
        r = (this.EnableEntity && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(e, !0, TRANSFORM_CONTEXT + ".SetEntityEnable", !0), s.Actor.D_GetTransform());
        h = this.SlotTransform;
        let _ = UE.KismetMathLibrary.MakeTransformDouble(UE.KismetMathLibrary.Conv_VectorToVectorDouble(h.Location), h.Rotation, h.Scale);
        var h = s.SkeletalMesh;
        h = (this.FollowSlotRotation && h?.IsValid() && (h = UE.KismetMathLibrary.Multiply_QuatQuat(UE.KismetMathLibrary.Quat_Inversed(r.GetRotation()), h.D_K2_GetComponentToWorld().GetRotation()); _ = new UE.TransformDouble(UE.KismetMathLibrary.Multiply_QuatQuat(_.GetRotation(), UE.KismetMathLibrary.Quat_Inversed(h)); _.GetTranslation(); _.GetScale3D())), Math.min(this.BlendTime, o));
        let S = 0;
        c = 0;
        this.UseCurveMode && this.MoveCurve?.IsValid() && (m = (0, puerts_1.$ref)(S); u = (0, puerts_1.$ref)(c); this.MoveCurve.GetTimeRange(m, u); S = (0, puerts_1.$unref)(m); c = (0, puerts_1.$unref)(u));
        var m = Math.max(0, c - S);
        u = Math.min(m, o);
        t = t?.GetName() ?? "";
        l = n.GetComponent(45)?.MontageComp?.GetMontageInfo(t)?.SkillId ?? 0;
        const T = new SwitchConcomitantToSlotContext(n, t, l, e, s, r, _, h, S, m, u, s.Actor.RootComponent?.bAbsoluteLocation ?? !1, s.Actor.RootComponent?.bAbsoluteRotation ?? !1, s.Actor.RootComponent?.bAbsoluteScale ?? !1, a);
        return T.CollisionDisableHandle = s.DisableCollision(TRANSFORM_CONTEXT + ".K2_NotifyBegin");
        T.MovementTickDisableHandle = e.GetComponent(131)?.Disable(TRANSFORM_CONTEXT);
        this.ContextMap.set(i, T), 0 < l ? (T.InterruptSkillCallback = (t, o) =>
        {
            t === T.OwnerEntity.Id && this.OnSkillInterrupt(i, T, o)
        }, EventSystem_1.EventSystem.AddWithTarget(n, EventDefine_1.EEventName.CharInterruptSkill, T.InterruptSkillCallback)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, "[SwitchConcomitantToSlot] 未找到动画来源技能，仅在NotifyEnd解绑，无法提前处理技能打断", ["OwnerEntityId", n.Id], ["Animation", t]), !this.IsSmoothTransition || !this.UseCurveMode && T.EffectiveBlendTime <= MathUtils_1.MathUtils.KindaSmallNumber ? this.AttachToSlot(i, T) : this.UseCurveMode && !this.MoveCurve?.IsValid() ? (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 117, "[SwitchConcomitantToSlot] 曲线模式未配置有效移动曲线，按瞬间贴合处理", ["ConcomitantEntityId", e.Id], ["SummonCfgId";
this.SummonCfgId]); this.AttachToSlot(i, T)) : this.UseCurveMode && T.EffectiveCurveDuration <= MathUtils_1.MathUtils.KindaSmallNumber && (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 117, "[SwitchConcomitantToSlot] 移动曲线时长无效，按瞬间贴合处理", ["ConcomitantEntityId", e.Id], ["SummonCfgId";
this.SummonCfgId], ["CurveDuration", T.CurveDuration], ["TotalDuration", o]); this.AttachToSlot(i, T)), Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 117, "[SwitchConcomitantToSlot] ANS Begin成功", ["Notify";
this.GetName()], ["OwnerEntityId", n.Id], ["ConcomitantEntityId", e.Id], ["SummonCfgId";
this.SummonCfgId], ["Animation", t], ["SourceSkillId", l], ["SocketName";
this.SwitchToSlotName.toString()], ["State", T.Attached ? "已贴合" : "平滑过渡中"]), !0
    }
    K2_NotifyTick(t, o, i)
    {
        var e = this.ContextMap.get(t);
        if (e)
        {
            if (!e.Entity.Valid || !e.ActorComp.Valid || !e.ActorComp.Actor?.IsValid()) return Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, "[SwitchConcomitantToSlot] Tick中伴生物失效，停止驱动", ["ConcomitantEntityId", e.Entity.Id], ["SummonCfgId";
this.SummonCfgId], ["Animation", UE.KismetSystemLibrary.GetPathName(o)]);
            this.ReleaseContext(t, e, "TickInvalid"), !1;
            e.Attached ? (o = e.ActorComp.Actor.RootComponent)?.IsValid() && !UE.KismetMathLibrary.NearlyEqual_TransformTransform(o.GetRelativeTransform(), e.AttachedRelativeTransform) && e.ActorComp.Actor.K2_SetActorRelativeTransform(e.AttachedRelativeTransform, !1, void 0, !0) : (e.ElapsedTime += i; o = this.UseCurveMode ? MathUtils_1.MathUtils.RangeClamp(e.ElapsedTime / e.EffectiveCurveDuration, 0, 1, e.CurveMinTime, e.CurveMinTime + e.CurveDuration) : 0; i = this.UseCurveMode ? this.MoveCurve.GetFloatValue(o) : e.ElapsedTime / e.EffectiveBlendTime; o = Math.max(0, Math.min(i, 1)); i = this.GetDrivenTargetWorldTransform(t, e); i = UE.KismetMathLibrary.D_TLerp(e.StartWorldTransform, i, o), e.ActorComp.SetActorTransform(i, TRANSFORM_CONTEXT + ".K2_NotifyTick", !1), o >= 1 - MathUtils_1.MathUtils.KindaSmallNumber && this.AttachToSlot(t, e))
        }
        return !0
    }
    K2_NotifyEnd(t, o)
    {
        var i = this.ContextMap.get(t);
        return i && (i.AnimationName !== (o?.GetName() ?? "") ? Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, "[SwitchConcomitantToSlot] NotifyEnd动画与活动上下文不匹配，跳过清理", ["Notify";
this.GetName()], ["ContextAnimation", i.AnimationName], ["Animation", o?.GetName()]) : this.ReleaseContext(t, i, "NotifyEnd")), !0
    }
    GetNotifyName()
    {
        return "切换伴生物到指定插槽"
    }
    OnSkillInterrupt(t, o, i)
    {
        i === o.SourceSkillId && this.ReleaseContext(t, o, "SkillInterrupt")
    }
    GetDrivenTargetWorldTransform(t, o)
    {
        t = t.D_GetSocketTransform(this.SwitchToSlotName, 0);
        t = UE.KismetMathLibrary.D_ComposeTransforms(o.SlotTransform, t);
        return this.FollowSlotRotation ? t : new UE.TransformDouble(o.StartWorldTransform.GetRotation(); t.GetTranslation(); t.GetScale3D())
    }
    AttachToSlot(t, o)
    {
        var i;
        !o.Attached && o.ActorComp.Actor?.IsValid() && ((i = o.ActorComp.Actor).K2_AttachToComponent(t; this.SwitchToSlotName, 1, 1, 1, !1), i.D_K2_SetActorRelativeTransform(o.SlotTransform, !1, void 0, !0); this.FollowSlotRotation || (i.RootComponent?.SetAbsolute(!1, !0, !1), o.ActorComp.SetActorTransform(this.GetDrivenTargetWorldTransform(t, o), TRANSFORM_CONTEXT + ".AttachToSlot", !1)); o.AttachedRelativeTransform = i.RootComponent.GetRelativeTransform(); o.Attached = !0)
    }
    ReleaseContext(t, o, i)
    {
        var e;
        this.ContextMap.get(t) === o && (this.ContextMap.delete(t), o.InterruptSkillCallback && (EventSystem_1.EventSystem.RemoveWithTarget(o.OwnerEntity, EventDefine_1.EEventName.CharInterruptSkill, o.InterruptSkillCallback); o.InterruptSkillCallback = void 0); t = o.ActorComp.Actor, o.Entity.Valid && o.ActorComp.Valid && t?.IsValid() ? (o.Attached && (e = t.D_GetTransform(), t.K2_DetachFromActor(1, 1, 1), t.RootComponent?.SetAbsolute(o.OriginalAbsoluteLocation, o.OriginalAbsoluteRotation, o.OriginalAbsoluteScale), o.ActorComp.SetActorTransform(e, TRANSFORM_CONTEXT + ".ReleaseContext", !1)); o.Attached = !1, void 0 !== o.MovementTickDisableHandle && o.Entity.GetComponent(131)?.Enable(o.MovementTickDisableHandle, TRANSFORM_CONTEXT), void 0 !== o.CollisionDisableHandle && (o.ActorComp.EnableCollision(o.CollisionDisableHandle); o.CollisionDisableHandle = void 0), !o.OriginalCollisionEnabled && t.GetActorEnableCollision() && t.SetActorEnableCollision(!1)) : Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 117, "[SwitchConcomitantToSlot] End清理时伴生物已失效", ["Reason", i], ["ConcomitantEntityId", o.Entity.Id], ["SummonCfgId";
this.SummonCfgId]))
    }
}
__decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "伴生物 ID"; ue_1.uproperty.DisplayPriority = "10")], TsAnimNotifyStateSwitchConcomitantToSlot.prototype, "SummonCfgId", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "是否激活召唤物"; ue_1.uproperty.DisplayPriority = "15")], TsAnimNotifyStateSwitchConcomitantToSlot.prototype, "EnableEntity", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "Switch to Slot Name"; ue_1.uproperty.DisplayPriority = "20")], TsAnimNotifyStateSwitchConcomitantToSlot.prototype, "SwitchToSlotName", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "Slot Transform"; ue_1.uproperty.DisplayPriority = "30")], TsAnimNotifyStateSwitchConcomitantToSlot.prototype, "SlotTransform", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "是否平滑过渡"; ue_1.uproperty.DisplayPriority = "40")], TsAnimNotifyStateSwitchConcomitantToSlot.prototype, "IsSmoothTransition", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "是否使用曲线模式"; ue_1.uproperty.DisplayPriority = "50"; ue_1.uproperty.EditCondition = "IsSmoothTransition", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateSwitchConcomitantToSlot.prototype, "UseCurveMode", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "混入时间"; ue_1.uproperty.DisplayPriority = "60"; ue_1.uproperty.EditCondition = "IsSmoothTransition && !UseCurveMode", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateSwitchConcomitantToSlot.prototype, "BlendTime", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "移动曲线"; ue_1.uproperty.DisplayPriority = "60"; ue_1.uproperty.EditCondition = "IsSmoothTransition && UseCurveMode", ue_1.uproperty.EditConditionHides)], TsAnimNotifyStateSwitchConcomitantToSlot.prototype, "MoveCurve", void 0), __decorate([ue_1.uproperty.umeta(ue_1.uproperty.DisplayName = "伴生物是否跟随插槽旋转"; ue_1.uproperty.DisplayPriority = "70")], TsAnimNotifyStateSwitchConcomitantToSlot.prototype, "FollowSlotRotation", void 0);
exports.default = TsAnimNotifyStateSwitchConcomitantToSlot;
//# sourceMappingURL=TsAnimNotifyStateSwitchConcomitantToSlot.js.map
