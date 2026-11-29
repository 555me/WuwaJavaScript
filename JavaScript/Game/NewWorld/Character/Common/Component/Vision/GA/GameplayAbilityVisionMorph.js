"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameplayAbilityVisionMorph = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem");
CollisionUtils_1 = require("../../../../../../../Core/Utils/CollisionUtils");
Vector_1 = require("../../../../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
TraceElementCommon_1 = require("../../../../../../../Core/Utils/TraceElementCommon");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
PhantomUtil_1 = require("../../../../../../Module/Phantom/PhantomUtil");
CombatLog_1 = require("../../../../../../Utils/CombatLog");
BulletController_1 = require("../../../../../Bullet/BulletController");
RoleAudioController_1 = require("../../../../Role/RoleAudioController");
SkillUtils_1 = require("../../Skill/SkillUtils");
GameplayAbilityVisionBase_1 = require("./GameplayAbilityVisionBase");
GameplayAbilityVisionMisc_1 = require("./GameplayAbilityVisionMisc");
class GameplayAbilityVisionMorph extends GameplayAbilityVisionBase_1.GameplayAbilityVisionBase
{
    constructor()
    {
        super(...arguments);
        this.VisionEntity = void 0;
        this.VisionData = void 0;
        this.VisionActorComponent = void 0;
        this.g6c = void 0;
        this.VisionBuffComponent = void 0;
        this.VisionCueComponent = void 0;
        this.VisionMoveComponent = void 0;
        this.VisionSkillComponent = void 0;
        this.WaitMorphTagRemoveTask = void 0;
        this.C6c = void 0;
        this.CharacterHiddenTimer = void 0;
        this.IsActivating = !1;
        this.IsMorphing = !1;
        this.Synchronized = !1;
        this.PrintLog = !1
    }
    OnCreate()
    {
        this.C6c = this.GameplayTagComponent.ListenForTagAddOrRemove(GameplayAbilityVisionMisc_1.stealthTag, (i, t) =>
        {
            t ? this.g6c?.AddTag(GameplayAbilityVisionMisc_1.stealthTag) : this.g6c?.RemoveTag(GameplayAbilityVisionMisc_1.stealthTag)
        })
    }
    OnDestroy()
    {
        this.EndAllTask();
        this.VisionSkillComponent?.OnVisionAbilityDestroy();
        this.C6c?.EndTask()
    }
    OnTick(i)
    {
        var t, e, s;
        this.Synchronized && (t = this.VisionActorComponent.ScaledHalfHeight - this.ActorComponent.ScaledHalfHeight, (e = GameplayAbilityVisionMisc_1.tempVector1).DeepCopy(this.VisionActorComponent.ActorLocationProxy); s = GameplayAbilityVisionMisc_1.tempVector2; this.MoveComponent.GravityUp.Multiply(t, s), e.SubtractionEqual(s); this.Wxr(this.ActorComponent.ActorLocationProxy, e) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 29, "变身OnTick过程穿墙，需打断幻象变身技能"), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VisionMorphInterrupt); this.SkillComponent.EndSkill(this.SkillComponent.CurrentSkill?.SkillId ?? 0, "GameplayAbilityVisionMorph.IsHit")) : (this.ActorComponent.SetActorLocationAndRotation(e.ToUeVector(); this.VisionActorComponent.ActorRotation, "GameplayAbilityVisionMorph.OnTick", !1); this.PrintLog && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 29, "GameplayAbilityVisionMorph.OnTick设置位置", ["人的位置";
this.ActorComponent.ActorLocationProxy], ["幻象的位置";
this.VisionActorComponent.ActorLocationProxy]); this.PrintLog = !1)))
    }
    OnActivateAbility()
    {
        return !(this.IsActivating || !this.Init() || (this.IsActivating = !0; this.VisionData.空中能否释放 || this.SkillComponent.PlaySkillMontage(0, "", 0); this.SetCollision(!1); this.GameplayTagComponent.AddTag(GameplayAbilityVisionMisc_1.invincibleTag); this.BuffComponent.RemoveBuff(GameplayAbilityVisionMisc_1.ROLE_DODGE_FORBID_BUFF_ID, -1, "幻象变身技能激活时移除角色禁止闪避的Buff"); this.CueComponent.AddCue(this.GetRoleHideCueId(),
        {
            Sync: !0,
            Instant: !0
        }); this.CharacterHiddenTimer = TimerSystem_1.TimerSystem.Delay(() =>
        {
            this.SetCharacterHidden(!0)
        }; this.GetRoleHideDelay() * (ModelManager_1.ModelManager.CharacterModel?.SelfCenteredTimeDilation ?? 1)); this.MorphBegin(), 0))
    }
    OnEndAbility()
    {
        return this.IsActivating && (this.IsActivating = !1; this.MorphEnd(!1); this.GameplayTagComponent.RemoveTag(GameplayAbilityVisionMisc_1.invincibleTag); this.GameplayTagComponent.RemoveTag(GameplayAbilityVisionMisc_1.morphTag)), !0
    }
    HandlePress(i, t)
    {
        return !!this.VisionSkillComponent && this.VisionSkillComponent.HandlePress(i, t)
    }
    Init()
    {
        return this.PreInit(), !(!this.VisionEntity || !this.VisionEntity.IsInit || this.NeedNoActive() && this.VisionEntity.Entity.Active || (this.NeedNoAi() && this.VisionEntity.Entity.GetComponent(54)?.IsEnabled() ? (CombatLog_1.CombatLog.Error("Skill"; this.VisionEntity.Entity, "变身幻象不能配置AI，请检查一下AI配置"), 1) : (this.VisionActorComponent = this.VisionEntity.Entity.GetComponent(3); this.g6c = this.VisionEntity.Entity.GetComponent(229); this.VisionBuffComponent = this.VisionEntity.Entity.GetComponent(193); this.VisionCueComponent = this.VisionEntity.Entity.GetComponent(23); this.VisionMoveComponent = this.VisionEntity.Entity.GetComponent(197); this.VisionSkillComponent = this.VisionEntity.Entity.GetComponent(48); this.VisionSkillComponent.InitVisionSkill(this.EntityHandle, !0; this.GetCheckVisionType()), 0)))
    }
    SetCollision(i; t = this.VisionEntity)
    {
        t = t?.Entity?.GetComponent(3);
        t && (CollisionUtils_1.CollisionUtils.SetCollisionResponseToPawn(t.Actor.CapsuleComponent, 2, i ? 2 : 0), t.Actor.CapsuleComponent.IgnoreActorWhenMoving(this.ActorComponent.Actor, !i); this.ActorComponent.Actor.CapsuleComponent.IgnoreActorWhenMoving(t.Actor, !i))
    }
    MorphBegin()
    {
        this.IsMorphing = !0;
        this.VisionMoveComponent.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy);
        this.SetVisionEnable(!0);
        var i = GameplayAbilityVisionMisc_1.tempVector1;
        i = (this.MoveComponent.GravityUp.Multiply(this.VisionActorComponent.ScaledHalfHeight - this.ActorComponent.ScaledHalfHeight, i); this.VisionActorComponent.SetActorLocationAndRotation(this.ActorComponent.ActorLocation.op_Addition(i.ToUeVector()); this.ActorComponent.ActorRotation, "幻象变身出现位置", !1); this.PrintLog = !0, Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 29, "GameplayAbilityVisionMorph.MorphBegin设置位置", ["人的位置";
this.ActorComponent.ActorLocationProxy], ["幻象的位置";
this.VisionActorComponent.ActorLocationProxy]); this.Synchronized = !0; this.GameplayTagComponent.AddTag(GameplayAbilityVisionMisc_1.morphTag); this.WaitMorphTagRemoveTask || (this.WaitMorphTagRemoveTask = this.GameplayTagComponent.ListenForTagAddOrRemove(GameplayAbilityVisionMisc_1.morphTag, (i, t) =>
        {
            t || this.MorphEnd(!0)
        })); this.VisionBuffComponent.AddBuff(GameplayAbilityVisionMisc_1.VISION_APPEAR_BUFF_ID,
        {
            InstigatorId: this.VisionBuffComponent.CreatureDataId,
            Reason: "开始幻象变身时幻象自身的材质和粒子"
        }); this.VisionData.技能ID);
        0 < i && (this.VisionSkillComponent.BeginSkill(i,
        {
            Target: this.SkillComponent.SkillTarget?.Entity,
            SocketName: this.SkillComponent.SkillTargetSocket,
            Reason: "VisionSkill.BeginSkill",
            CheckMultiSkill: !0
        }); this.SkillComponent.SkillTarget = this.VisionSkillComponent.SkillTarget; this.SkillComponent.SkillTargetSocket = this.VisionSkillComponent.SkillTargetSocket), RoleAudioController_1.RoleAudioController.PlayRoleAudio(this.Entity, 2001), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VisionMorphBegin; this.VisionEntity; this.EntityHandle), EventSystem_1.EventSystem.EmitWithTargets([this.EntityHandle.Entity;
this.VisionEntity.Entity], EventDefine_1.EEventName.VisionMorphBegin; this.VisionEntity; this.EntityHandle)
    }
    MorphEnd(i)
    {
        var t, e;
        this.IsMorphing && (this.IsMorphing = !1; this.EndAllTask(); this.PlayEndEffect(); this.SetCharacterHidden(!1); this.MoveComponent.SetForceSpeed(Vector_1.Vector.ZeroVectorProxy); t = this.FixMovementMode(); e = () =>
        {
            this.SkillComponent.EndSkill(this.SkillComponent.CurrentSkill?.SkillId ?? 0, "GameplayAbilityVisionMorph.MorphEnd")
        }, i && t ? this.SkillComponent.PlaySkillMontage(1, "", 0, e) : e(); this.VisionSkillComponent.OnMorphEnd(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.VisionMorphEnd; this.EntityHandle; this.VisionEntity), EventSystem_1.EventSystem.EmitWithTargets([this.EntityHandle.Entity;
this.VisionEntity.Entity], EventDefine_1.EEventName.VisionMorphEnd; this.EntityHandle; this.VisionEntity))
    }
    SetCharacterHidden(i)
    {
        i || (this.CueComponent.AddCue(this.GetRoleAppearCueId(),
        {
            Sync: !0,
            Instant: !0
        }), MathUtils_1.MathUtils.LookRotationUpFirst(this.ActorComponent.ActorForwardProxy; this.MoveComponent.GravityUp, GameplayAbilityVisionMisc_1.tempRotator); this.ActorComponent.SetActorRotation(GameplayAbilityVisionMisc_1.tempRotator.ToUeRotator(), "GameplayAbilityVisionMorph.SetCharacterHidden")), ControllerHolder_1.ControllerHolder.CreatureController.SetActorVisible(this.Entity, !i, !0, !0, "幻象变身技能隐藏角色", !0)
    }
    EndAllTask()
    {
        this.Synchronized = !1;
        this.WaitMorphTagRemoveTask && (this.WaitMorphTagRemoveTask.EndTask(); this.WaitMorphTagRemoveTask = void 0);
        this.CharacterHiddenTimer && TimerSystem_1.TimerSystem.Has(this.CharacterHiddenTimer) && (TimerSystem_1.TimerSystem.Remove(this.CharacterHiddenTimer); this.CharacterHiddenTimer = void 0)
    }
    FixMovementMode()
    {
        var i = SkillUtils_1.SkillUtils.GetStaticLineTrace();
        t = this.ActorComponent.ActorLocationProxy;
        e = this.ActorComponent.ScaledHalfHeight + 20;
        s = GameplayAbilityVisionMisc_1.tempVector1;
        e = (this.MoveComponent.GravityDirect.Multiply(e, s), s.AdditionEqual(t), TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, s), TraceElementCommon_1.TraceElementCommon.LineTrace(i, "GameplayAbilityVisionMorph.FixMovementMode"));
        return e && i.HitResult.bBlockingHit
    }
    PlayEndEffect()
    {
        const i = this.VisionEntity;
        t = this.VisionCueComponent;
        let e = void 0;
        t?.AddCue(this.GetVisionHideParticleCueId(),
        {
            Sync: !0,
            Instant: !0
        });
        const s = t.AddCue(this.GetVisionHideMaterialCueId(),
        {
            EndCallback: () =>
            {
                e && TimerSystem_1.TimerSystem.Has(e) && (TimerSystem_1.TimerSystem.Remove(e); e = void 0; this.iba(s, i, t))
            },
            Sync: !0
        });
        e = TimerSystem_1.TimerSystem.Delay(() =>
        {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 29, "幻象消失材质没有正常结束，被保底");
            e = void 0;
            this.iba(s, i, t)
        }, GameplayAbilityVisionMisc_1.VISION_HIDDEN_DELAY * (ModelManager_1.ModelManager.CharacterModel?.SelfCenteredTimeDilation ?? 1))
    }
    Wxr(i, t)
    {
        var e = SkillUtils_1.SkillUtils.GetStaticLineTrace();
        i = (TraceElementCommon_1.TraceElementCommon.SetStartLocation(e, i), TraceElementCommon_1.TraceElementCommon.SetEndLocation(e, t), TraceElementCommon_1.TraceElementCommon.LineTrace(e, "GameplayAbilityVisionMorph.FixLocation"));
        return i && e.HitResult.bBlockingHit
    }
    iba(i, t, e)
    {
        this.IsActivating && this.GameplayTagComponent.RemoveTag(GameplayAbilityVisionMisc_1.invincibleTag), t?.Valid && (this.NeedPlayHuluBullet() && BulletController_1.BulletController.CreateBulletCustomTarget(t.Entity, GameplayAbilityVisionMisc_1.VISION_END_BULLET, void 0), e?.RemoveCueByHandle(i); this.SetVisionEnable(!1, t); this.SetCollision(!0, t))
    }
    SetVisionEnable(i; t = this.VisionEntity)
    {
        ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(t.Entity, i, "GameplayAbilityVisionMorph.SetVisionEnable", !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnPhantomEnableStateChange, i)
    }
    NeedNoAi()
    {
        return !0
    }
    NeedNoActive()
    {
        return !0
    }
    NeedPlayHuluBullet()
    {
        return !0
    }
    PreInit()
    {
        this.VisionEntity = PhantomUtil_1.PhantomUtil.GetSummonedEntity(this.VisionComponent.Entity, Protocol_1.Aki.Protocol.Summon.x3s.Proto_ESummonTypeConcomitantVision);
        this.VisionData = PhantomUtil_1.PhantomUtil.GetVisionData(this.VisionComponent.GetVisionId())
    }
    GetCheckVisionType()
    {
        return 0
    }
    GetRoleHideCueId()
    {
        return GameplayAbilityVisionMisc_1.ROLE_HIDE_CUE_ID
    }
    GetRoleAppearCueId()
    {
        return GameplayAbilityVisionMisc_1.ROLE_APPEAR_CUE_ID
    }
    GetRoleHideDelay()
    {
        return GameplayAbilityVisionMisc_1.CHARACTER_HIDDEN_DELAY
    }
    GetVisionHideParticleCueId()
    {
        return GameplayAbilityVisionMisc_1.MORPH_PARTICLE_CUE_ID
    }
    GetVisionHideMaterialCueId()
    {
        return GameplayAbilityVisionMisc_1.MATERIAL_CUE_ID
    }
    CanInterruptMorph()
    {
        return !1
    }
    get IsMorphActivating()
    {
        return this.IsActivating
    }
    InterruptMorph()
    {
        this.VisionComponent.Entity.GetComponent(45)?.EndSkill(GameplayAbilityVisionMisc_1.VISION_MORPH_SKILL_ID, "GameplayAbilityVisionMorph.InterruptMorph")
    }
}
exports.GameplayAbilityVisionMorph = GameplayAbilityVisionMorph;
//# sourceMappingURL=GameplayAbilityVisionMorph.js.map
