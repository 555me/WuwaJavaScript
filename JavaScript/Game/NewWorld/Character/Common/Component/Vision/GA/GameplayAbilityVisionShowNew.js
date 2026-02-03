"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GameplayAbilityVisionShowNew = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    CalabashDevelopRewardByMonsterId_1 = require("../../../../../../../Core/Define/ConfigQuery/CalabashDevelopRewardByMonsterId"),
    Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    CollisionUtils_1 = require("../../../../../../../Core/Utils/CollisionUtils"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    EffectSystem_1 = require("../../../../../../Effect/EffectSystem"),
    Global_1 = require("../../../../../../Global"),
    GlobalData_1 = require("../../../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../../../../../World/Define/WaitEntityTask"),
    BulletController_1 = require("../../../../../Bullet/BulletController"),
    CharacterBuffIds_1 = require("../../Abilities/CharacterBuffIds"),
    InputDefine_1 = require("../../Input/InputLayerFunction/InputDefine"),
    GameplayAbilityVisionBase_1 = require("./GameplayAbilityVisionBase"),
    GameplayAbilityVisionMisc_1 = require("./GameplayAbilityVisionMisc"),
    CREATE_VISION_EFFECT_PATH = "/Game/Aki/Effect/EffectGroup/Common/Vision/DA_Fx_Group_Vision_Summon_Loop.DA_Fx_Group_Vision_Summon_Loop",
    CANNOT_SHOW_VISION_BUFF_ID = 70067005;
class GameplayAbilityVisionShowNew extends GameplayAbilityVisionBase_1.GameplayAbilityVisionBase {
    constructor() {
        super(...arguments), this.HasNoNewTag = !0, this.dJf = !1, this.qUf = void 0, this._Ef = void 0, this.fAr = void 0, this.vDr = void 0, this.PCg = void 0, this.FZo = i => {
            -1140906579 === i.BulletDataMain.Execution.SendGameplayEventTagToAttackerOnEnd.TagId && i.AttackerActorComp?.IsAutonomousProxy && 0 < ModelManager_1.ModelManager.PhantomInteractModel.SummonMonsterId && (this.GameplayTagComponent.HasTag(GameplayAbilityVisionMisc_1.morphTag) ? this.PlayerBuffComp?.RemoveBuff(CANNOT_SHOW_VISION_BUFF_ID, 1, "GameplayAbilityVisionShowNew") : (this.OUf(i.MoveInfo.LastFramePosition), this.Summon(i.MoveInfo.LastFramePosition.ToUeVector())))
        }, this.mJf = i => {
            void 0 !== this.TQ_ && i.BulletEntityId === this.TQ_ && this.mEf()
        }, this.uEf = void 0, this.kZo = void 0, this.MAr = void 0, this.cEf = i => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31, "[GameplayAbilityVisionShowNew.OnWaitVisionSummon] ", ["result", i]), GameplayAbilityVisionShowNew.lEf && (GameplayAbilityVisionShowNew.lEf = void 0), void 0 !== this.qUf && (EffectSystem_1.EffectSystem.StopEffectById(this.qUf, "VisionEffectCreated", !0), this.qUf = void 0), i && this._Ef && (GameplayAbilityVisionShowNew.MZo = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this._Ef), GameplayAbilityVisionShowNew.MZo) && GameplayAbilityVisionShowNew.MZo.Valid && (this.uEf = GameplayAbilityVisionShowNew.MZo.Entity.GetComponent(3), this.uEf) && this.uEf.Valid && (this.fAr = GameplayAbilityVisionShowNew.MZo.Entity.GetComponent(21), this.fAr) && this.fAr.Valid && (i = GameplayAbilityVisionShowNew.MZo.Entity.GetComponent(222)) && i.Valid && (i.AddBuff(CharacterBuffIds_1.gameplayAbilityVisionBuffId.VisionSummonBuffId, {
                InstigatorId: i.CreatureDataId,
                Reason: "GameplayAbilityVisionShow.Summon"
            }), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(GameplayAbilityVisionShowNew.MZo.Entity, !0, "GameplayAbilityVisionSummon.SetVisionEnable", !0), this.aZo(!0), this.PlayerTagComp?.AddTag(GameplayAbilityVisionMisc_1.newShowVisionTag), this.MAr || (this.MAr = this.PlayerTagComp?.ListenForTagAddOrRemove(GameplayAbilityVisionMisc_1.newShowVisionTag, (i, t) => {
                t || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 28, "召唤幻象正常结束"), this.SAr())
            })), this.kZo = GameplayAbilityVisionShowNew.MZo.Entity.GetComponent(43), this.kZo) && this.kZo.Valid && (!this.HasNoNewTag && this.dJf || this.kZo.BeginSkillAsync(GameplayAbilityVisionMisc_1.EXPLORE_SKILL_ID, {
                Reason: "GameplayAbilityVisionShow.PostSummon"
            }), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, this.zpe))
        }, this.kQo = 0, this.TQ_ = void 0, this.zpe = (i, t) => {
            t.CreatureDataId === this._Ef && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, this.zpe), Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31, "[GameplayAbilityVisionShowNew.OnRemoveEntity] Vision被移除", ["removeType", i]), this.eer(), this.PlayerTagComp?.RemoveTag(GameplayAbilityVisionMisc_1.newShowVisionTag), this._Ef = void 0, GameplayAbilityVisionShowNew.MZo = void 0, this.uEf = void 0, this.kZo = void 0, this.PlayerBuffComp?.RemoveBuff(CANNOT_SHOW_VISION_BUFF_ID, 1, "GameplayAbilityVisionShowNew"), this.dSe())
        }, this.M6l = () => {
            this.PCg = this.UXf, this.GameplayTagComponent.HasTag(-1281364710) && this.PCg?.AddTag(-1281364710), this.GameplayTagComponent.HasTag(508505238) && this.PCg?.AddTag(508505238)
        }, this.E6l = () => {
            this.PCg?.RemoveTag(-1281364710), this.PCg?.RemoveTag(508505238), this.PCg = void 0
        }, this.syg = (i, t) => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31, "[GameplayAbilityVisionShowNew.OnVisionTagChange] ", ["tagId", i], ["tagExist", t]), -1281364710 === i && (this.UXf || this.PCg) && (t ? (this.UXf?.AddTag(-1281364710), this.PCg = this.UXf) : (this.UXf?.RemoveTag(-1281364710), this.PCg = void 0)), 508505238 === i && (this.UXf || this.PCg) && (t ? (this.UXf?.AddTag(508505238), this.PCg = this.UXf) : (this.UXf?.RemoveTag(508505238), this.PCg = void 0))
        }
    }
    OnCreate() {
        EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.BulletDestroy, this.FZo)
    }
    OnDestroy() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.BulletDestroy, this.FZo), GameplayAbilityVisionShowNew.MZo || GameplayAbilityVisionShowNew.lEf || this.PlayerBuffComp?.RemoveBuff(CANNOT_SHOW_VISION_BUFF_ID, 1, "GameplayAbilityVisionShowNew"), this.vDr && (TimerSystem_1.TimerSystem.Remove(this.vDr), this.vDr = void 0), this.dSe()
    }
    OnActivateAbility() {
        return GameplayAbilityVisionShowNew.MZo && GameplayAbilityVisionShowNew.MZo.Valid ? (this.SkillComponent.EndSkill(this.SkillComponent.CurrentSkill?.SkillId ?? 0, "GameplayAbilityVisionShow.HadVisionEntity"), !1) : (this.HasNoNewTag = !this.PlayerTagComp?.HasTag(GameplayAbilityVisionMisc_1.newVisionInteractTag), this.hgf() ? this.SkillComponent.EndSkill(this.SkillComponent.CurrentSkill?.SkillId ?? 0, "GameplayAbilityVisionShow.OnActivateAbility") : this.SkillComponent.PlaySkillMontage(0, "", 0, () => {
            this.SkillComponent.EndSkill(this.SkillComponent.CurrentSkill?.SkillId ?? 0, "GameplayAbilityVisionShow.OnActivateAbility")
        }), this.mSe(), !0)
    }
    OUf(i) {
        void 0 !== this.qUf && (EffectSystem_1.EffectSystem.StopEffectById(this.qUf, "NeedShowNewEffect", !0), this.qUf = void 0);
        var t = new UE.TransformDouble;
        t.SetLocation(i.ToUeVector()), this.qUf = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t, CREATE_VISION_EFFECT_PATH, "WaitVisionEntityCreate")
    }
    Summon(i) {
        var t = ModelManager_1.ModelManager.PhantomInteractModel.SummonMonsterId,
            e = CalabashDevelopRewardByMonsterId_1.configCalabashDevelopRewardByMonsterId.GetConfig(t),
            e = (this.dJf = e?.IsWorldInteractable ?? !1, this.ActorComponent.CreatureData.GetCreatureDataId()),
            s = ControllerHolder_1.ControllerHolder.CreatureController.GenUniqueId(),
            o = Protocol_1.Aki.Protocol.s4s.create(),
            i = (o.r5n = InputDefine_1.SKILL_ID_SHOW_VISION, o.rVn = !1, o.l8n = i, Protocol_1.Aki.Protocol.D2s.create()),
            l = this.ActorComponent.ActorRotationProxy,
            l = (i.Pitch = 0, i.Yaw = l.Yaw, i.Roll = 0, o._8n = i, o.UKn = t, o.RKn = MathUtils_1.MathUtils.NumberToLong(s), Protocol_1.Aki.Protocol.rSf.create());
        l.DKn = o, l.AKn = MathUtils_1.MathUtils.NumberToLong(e), GameplayAbilityVisionShowNew.lEf = WaitEntityTask_1.WaitEntityTask.Create("[GameplayAbilityVisionShow.Summon] WaitVisionSummon", s, this.cEf, -1, !1, !0), this.dEf(l, s), this._Ef = s
    }
    async dEf(i, t) {
        i = await Net_1.Net.CallAsync(28196, i);
        return i.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.CreatureController.RemoveEntity(t, "GameplayAbilityVisionShowNew"), GameplayAbilityVisionShowNew.lEf && GameplayAbilityVisionShowNew.lEf.Cancel(), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(i.Q4n, 15057), this.PlayerBuffComp?.RemoveBuff(CANNOT_SHOW_VISION_BUFF_ID, 1, "GameplayAbilityVisionShowNew"), this.dSe()), !0
    }
    aZo(i) {
        CollisionUtils_1.CollisionUtils.SetCollisionResponseToPawn(this.uEf.Actor.CapsuleComponent, 2, i ? 2 : 0), this.uEf.Actor.CapsuleComponent.IgnoreActorWhenMoving(this.ActorComponent.Actor, !i), this.ActorComponent.Actor.CapsuleComponent.IgnoreActorWhenMoving(this.uEf.Actor, !i)
    }
    SAr() {
        this.eer(), this.NZo()
    }
    eer() {
        this.MAr && (this.MAr.EndTask(), this.MAr = void 0)
    }
    NZo() {
        let i = void 0;
        this.fAr?.AddCue(GameplayAbilityVisionMisc_1.SUMMON_PARTICLE_CUE_ID, {
            Sync: !0,
            Instant: !0
        }), this.kQo = this.fAr.AddCue(GameplayAbilityVisionMisc_1.MATERIAL_CUE_ID, {
            EndCallback: () => {
                i && TimerSystem_1.TimerSystem.Has(i) && (TimerSystem_1.TimerSystem.Remove(i), i = void 0, this.iba())
            },
            Sync: !0
        }), i = TimerSystem_1.TimerSystem.Delay(() => {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 28, "幻象消失材质没有正常结束，被保底"), i = void 0, this.iba()
        }, GameplayAbilityVisionMisc_1.VISION_HIDDEN_DELAY)
    }
    iba() {
        var i;
        GameplayAbilityVisionShowNew.MZo?.Valid && ((i = BulletController_1.BulletController.CreateBulletCustomTarget(GameplayAbilityVisionShowNew.MZo.Entity, GameplayAbilityVisionMisc_1.VISION_END_BULLET, void 0)) && i.Valid && (this.TQ_ = i.Id, EventSystem_1.EventSystem.OnceWithTarget(GameplayAbilityVisionShowNew.MZo.Entity, EventDefine_1.EEventName.BulletDestroy, this.mJf)), this.SetVisionEnable(!1), this.vDr = TimerSystem_1.TimerSystem.Delay(() => {
            EventSystem_1.EventSystem.HasWithTarget(GameplayAbilityVisionShowNew.MZo.Entity, EventDefine_1.EEventName.BulletDestroy, this.mJf) && EventSystem_1.EventSystem.RemoveWithTarget(GameplayAbilityVisionShowNew.MZo.Entity, EventDefine_1.EEventName.BulletDestroy, this.mJf), this.mEf()
        }, 5e3), this.fAr?.RemoveCueByHandle(this.kQo))
    }
    async mEf() {
        var i, t;
        return TimerSystem_1.TimerSystem.Has(this.vDr) && (TimerSystem_1.TimerSystem.Remove(this.vDr), this.vDr = void 0), !!(this._Ef && GameplayAbilityVisionShowNew.MZo && GameplayAbilityVisionShowNew.MZo.Valid) && (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.GetComponent(0)?.GetCreatureDataId(), (i = Protocol_1.Aki.Protocol.scs.create()).xKn = [GameplayAbilityVisionShowNew.MZo.CreatureDataId], i.PKn = Protocol_1.Aki.Protocol.Fks.Proto_RemoveTypeForce, i.r5n = InputDefine_1.SKILL_ID_SHOW_VISION, i.YWn = t, (t = await Net_1.Net.CallAsync(16689, i)).G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.G9n, 16968), !1) : (this._Ef = void 0, GameplayAbilityVisionShowNew.MZo = void 0, this.uEf = void 0, this.kZo = void 0, this.PlayerBuffComp?.RemoveBuff(CANNOT_SHOW_VISION_BUFF_ID, 1, "GameplayAbilityVisionShowNew"), this.dSe(), !0))
    }
    SetVisionEnable(i) {
        ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(GameplayAbilityVisionShowNew.MZo.Entity, i, "GameplayAbilityVisionSummon.SetVisionEnable", !0), void 0 === this.TQ_ && this.mEf()
    }
    get PlayerEntity() {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(i)
    }
    get PlayerTagComp() {
        return this.PlayerEntity?.GetComponent(217)
    }
    get PlayerBuffComp() {
        return this.PlayerEntity?.GetComponent(222)
    }
    hgf() {
        var i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !!i && !!(i = i.Entity.CheckGetComponent(242)) && "Motorcycle" === i.VehicleType
    }
    get UXf() {
        var i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (i) {
            i = i.Entity.CheckGetComponent(242);
            if (i && "Motorcycle" === i.VehicleType) {
                i = i.VehicleEntity?.CheckGetComponent(217);
                if (i) return i
            }
        }
    }
    mSe() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnEnterVehicle, this.M6l) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), this.GameplayTagComponent.HasTagAddOrRemoveListener(-1281364710, this.syg) || this.GameplayTagComponent.AddTagAddOrRemoveListener(-1281364710, this.syg), this.GameplayTagComponent.HasTagAddOrRemoveListener(508505238, this.syg) || this.GameplayTagComponent.AddTagAddOrRemoveListener(508505238, this.syg), this.hgf() && (this.GameplayTagComponent.HasTag(-1281364710) && (this.UXf?.AddTag(-1281364710), this.PCg = this.UXf), this.GameplayTagComponent.HasTag(508505238)) && (this.UXf?.AddTag(508505238), this.PCg = this.UXf)
    }
    dSe() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnEnterVehicle, this.M6l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), this.Entity && this.GameplayTagComponent.HasTagAddOrRemoveListener(-1281364710, this.syg) && this.GameplayTagComponent.RemoveTagAddOrRemoveListener(-1281364710, this.syg), this.Entity && this.GameplayTagComponent.HasTagAddOrRemoveListener(508505238, this.syg) && this.GameplayTagComponent.RemoveTagAddOrRemoveListener(508505238, this.syg)
    }
}(exports.GameplayAbilityVisionShowNew = GameplayAbilityVisionShowNew).lEf = void 0, GameplayAbilityVisionShowNew.MZo = void 0;
//# sourceMappingURL=GameplayAbilityVisionShowNew.js.map