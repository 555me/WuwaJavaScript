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
        super(...arguments), this.HasNoNewTag = !0, this.Y6f = !1, this.hRf = void 0, this.Jvf = void 0, this.fAr = void 0, this.vDr = void 0, this.TJf = void 0, this.FZo = i => {
            -1140906579 === i.BulletDataMain.Execution.SendGameplayEventTagToAttackerOnEnd.TagId && !this.GameplayTagComponent.HasTag(GameplayAbilityVisionMisc_1.morphTag) && i.AttackerActorComp?.IsAutonomousProxy && 0 < ModelManager_1.ModelManager.PhantomInteractModel.SummonMonsterId && (this.lRf(i.MoveInfo.LastFramePosition), this.Summon(i.MoveInfo.LastFramePosition.ToUeVector()))
        }, this.z6f = i => {
            void 0 !== this.TQ_ && i.BulletEntityId === this.TQ_ && this.iyf()
        }, this.Zvf = void 0, this.kZo = void 0, this.MAr = void 0, this.eyf = i => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31, "[GameplayAbilityVisionShowNew.OnWaitVisionSummon] ", ["result", i]), GameplayAbilityVisionShowNew.zvf && (GameplayAbilityVisionShowNew.zvf = void 0), void 0 !== this.hRf && (EffectSystem_1.EffectSystem.StopEffectById(this.hRf, "VisionEffectCreated", !0), this.hRf = void 0), i && this.Jvf && (GameplayAbilityVisionShowNew.MZo = ModelManager_1.ModelManager.CreatureModel?.GetEntity(this.Jvf), GameplayAbilityVisionShowNew.MZo) && GameplayAbilityVisionShowNew.MZo.Valid && (this.Zvf = GameplayAbilityVisionShowNew.MZo.Entity.GetComponent(3), this.Zvf) && this.Zvf.Valid && (this.fAr = GameplayAbilityVisionShowNew.MZo.Entity.GetComponent(21), this.fAr) && this.fAr.Valid && (i = GameplayAbilityVisionShowNew.MZo.Entity.GetComponent(220)) && i.Valid && (i.AddBuff(CharacterBuffIds_1.gameplayAbilityVisionBuffId.VisionSummonBuffId, {
                InstigatorId: i.CreatureDataId,
                Reason: "GameplayAbilityVisionShow.Summon"
            }), ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(GameplayAbilityVisionShowNew.MZo.Entity, !0, "GameplayAbilityVisionSummon.SetVisionEnable", !0), this.aZo(!0), this.PlayerTagComp?.AddTag(GameplayAbilityVisionMisc_1.newShowVisionTag), this.MAr || (this.MAr = this.PlayerTagComp?.ListenForTagAddOrRemove(GameplayAbilityVisionMisc_1.newShowVisionTag, (i, t) => {
                t || (Log_1.Log.CheckInfo() && Log_1.Log.Info("Battle", 28, "召唤幻象正常结束"), this.SAr())
            })), this.kZo = GameplayAbilityVisionShowNew.MZo.Entity.GetComponent(41), this.kZo) && this.kZo.Valid && (!this.HasNoNewTag && this.Y6f || this.kZo.BeginSkillAsync(GameplayAbilityVisionMisc_1.EXPLORE_SKILL_ID, {
                Reason: "GameplayAbilityVisionShow.PostSummon"
            }), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RemoveEntity, this.zpe))
        }, this.ota = void 0, this.kQo = 0, this.TQ_ = void 0, this.zpe = (i, t) => {
            t.CreatureDataId === this.Jvf && (EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RemoveEntity, this.zpe), Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31, "[GameplayAbilityVisionShowNew.OnRemoveEntity] Vision被移除", ["removeType", i]), this.eer(), this.PlayerTagComp?.RemoveTag(GameplayAbilityVisionMisc_1.newShowVisionTag), this.Jvf = void 0, GameplayAbilityVisionShowNew.MZo = void 0, this.Zvf = void 0, this.kZo = void 0, this.PlayerBuffComp?.RemoveBuff(CANNOT_SHOW_VISION_BUFF_ID, 1, "GameplayAbilityVisionShowNew"), this.dSe())
        }, this.M6l = () => {
            this.TJf = this.TVf, this.GameplayTagComponent.HasTag(-1281364710) && this.TJf?.AddTag(-1281364710), this.GameplayTagComponent.HasTag(508505238) && this.TJf?.AddTag(508505238)
        }, this.E6l = () => {
            this.TJf?.RemoveTag(-1281364710), this.TJf?.RemoveTag(508505238), this.TJf = void 0
        }, this.fZf = (i, t) => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("Temp", 31, "[GameplayAbilityVisionShowNew.OnVisionTagChange] ", ["tagId", i], ["tagExist", t]), -1281364710 === i && (this.TVf || this.TJf) && (t ? (this.TVf?.AddTag(-1281364710), this.TJf = this.TVf) : (this.TVf?.RemoveTag(-1281364710), this.TJf = void 0)), 508505238 === i && (this.TVf || this.TJf) && (t ? (this.TVf?.AddTag(508505238), this.TJf = this.TVf) : (this.TVf?.RemoveTag(508505238), this.TJf = void 0))
        }
    }
    OnCreate() {
        EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.BulletDestroy, this.FZo)
    }
    OnDestroy() {
        EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.BulletDestroy, this.FZo), GameplayAbilityVisionShowNew.MZo || GameplayAbilityVisionShowNew.zvf || this.PlayerBuffComp?.RemoveBuff(CANNOT_SHOW_VISION_BUFF_ID, 1, "GameplayAbilityVisionShowNew"), this.vDr && (TimerSystem_1.TimerSystem.Remove(this.vDr), this.vDr = void 0), this.dSe()
    }
    OnActivateAbility() {
        return GameplayAbilityVisionShowNew.MZo && GameplayAbilityVisionShowNew.MZo.Valid ? (this.SkillComponent.EndSkill(this.SkillComponent.CurrentSkill?.SkillId ?? 0, "GameplayAbilityVisionShow.HadVisionEntity"), !1) : (this.HasNoNewTag = !this.PlayerTagComp?.HasTag(GameplayAbilityVisionMisc_1.newVisionInteractTag), this.F_f() ? this.SkillComponent.EndSkill(this.SkillComponent.CurrentSkill?.SkillId ?? 0, "GameplayAbilityVisionShow.OnActivateAbility") : this.SkillComponent.PlaySkillMontage(0, "", 0, () => {
            this.SkillComponent.EndSkill(this.SkillComponent.CurrentSkill?.SkillId ?? 0, "GameplayAbilityVisionShow.OnActivateAbility")
        }), this.mSe(), !0)
    }
    lRf(i) {
        void 0 !== this.hRf && (EffectSystem_1.EffectSystem.StopEffectById(this.hRf, "NeedShowNewEffect", !0), this.hRf = void 0);
        var t = new UE.TransformDouble;
        t.SetLocation(i.ToUeVector()), this.hRf = EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, t, CREATE_VISION_EFFECT_PATH, "WaitVisionEntityCreate")
    }
    Summon(i) {
        var t = ModelManager_1.ModelManager.PhantomInteractModel.SummonMonsterId,
            e = CalabashDevelopRewardByMonsterId_1.configCalabashDevelopRewardByMonsterId.GetConfig(t),
            e = (this.Y6f = e?.IsWorldInteractable ?? !1, this.ActorComponent.CreatureData.GetCreatureDataId()),
            s = ControllerHolder_1.ControllerHolder.CreatureController.GenUniqueId(),
            o = Protocol_1.Aki.Protocol.s4s.create(),
            i = (o.r5n = InputDefine_1.SKILL_ID_SHOW_VISION, o.rVn = !1, o.l8n = i, Protocol_1.Aki.Protocol.D2s.create()),
            a = this.ActorComponent.ActorRotationProxy,
            a = (i.Pitch = 0, i.Yaw = a.Yaw, i.Roll = 0, o._8n = i, o.UKn = t, o.RKn = MathUtils_1.MathUtils.NumberToLong(s), Protocol_1.Aki.Protocol.ypf.create());
        a.DKn = o, a.AKn = MathUtils_1.MathUtils.NumberToLong(e), GameplayAbilityVisionShowNew.zvf = WaitEntityTask_1.WaitEntityTask.Create("[GameplayAbilityVisionShow.Summon] WaitVisionSummon", s, this.eyf, -1, !1, !0), this.tyf(a, s), this.Jvf = s
    }
    async tyf(i, t) {
        i = await Net_1.Net.CallAsync(17712, i);
        return i.Q4n !== Protocol_1.Aki.Protocol.Q4n.KRs && (ControllerHolder_1.ControllerHolder.CreatureController.RemoveEntity(t, "GameplayAbilityVisionShowNew"), GameplayAbilityVisionShowNew.zvf && GameplayAbilityVisionShowNew.zvf.Cancel(), ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(i.Q4n, 21698), this.PlayerBuffComp?.RemoveBuff(CANNOT_SHOW_VISION_BUFF_ID, 1, "GameplayAbilityVisionShowNew"), this.dSe()), !0
    }
    aZo(i) {
        CollisionUtils_1.CollisionUtils.SetCollisionResponseToPawn(this.Zvf.Actor.CapsuleComponent, 2, i ? 2 : 0), this.Zvf.Actor.CapsuleComponent.IgnoreActorWhenMoving(this.ActorComponent.Actor, !i), this.ActorComponent.Actor.CapsuleComponent.IgnoreActorWhenMoving(this.Zvf.Actor, !i)
    }
    SAr() {
        this.eer(), this.NZo()
    }
    eer() {
        this.MAr && (this.MAr.EndTask(), this.MAr = void 0)
    }
    NZo() {
        this.ota = TimerSystem_1.TimerSystem.Delay(() => {
            Log_1.Log.CheckWarn() && Log_1.Log.Warn("Battle", 28, "幻象消失材质没有正常结束，被保底"), this.iba()
        }, GameplayAbilityVisionMisc_1.VISION_HIDDEN_DELAY), this.fAr?.AddCue(GameplayAbilityVisionMisc_1.SUMMON_PARTICLE_CUE_ID, {
            Sync: !0,
            Instant: !0
        }), this.kQo = this.fAr.AddCue(GameplayAbilityVisionMisc_1.MATERIAL_CUE_ID, {
            EndCallback: () => {
                TimerSystem_1.TimerSystem.Has(this.ota) && (TimerSystem_1.TimerSystem.Remove(this.ota), this.iba())
            },
            Sync: !0
        })
    }
    iba() {
        var i;
        this.ota = void 0, GameplayAbilityVisionShowNew.MZo?.Valid && ((i = BulletController_1.BulletController.CreateBulletCustomTarget(GameplayAbilityVisionShowNew.MZo.Entity, GameplayAbilityVisionMisc_1.VISION_END_BULLET, void 0)) && i.Valid && (this.TQ_ = i.Id, EventSystem_1.EventSystem.OnceWithTarget(GameplayAbilityVisionShowNew.MZo.Entity, EventDefine_1.EEventName.BulletDestroy, this.z6f)), this.SetVisionEnable(!1), this.vDr = TimerSystem_1.TimerSystem.Delay(() => {
            EventSystem_1.EventSystem.HasWithTarget(GameplayAbilityVisionShowNew.MZo.Entity, EventDefine_1.EEventName.BulletDestroy, this.z6f) && EventSystem_1.EventSystem.RemoveWithTarget(GameplayAbilityVisionShowNew.MZo.Entity, EventDefine_1.EEventName.BulletDestroy, this.z6f), this.iyf()
        }, 5e3), this.fAr?.RemoveCueByHandle(this.kQo))
    }
    async iyf() {
        var i, t;
        return TimerSystem_1.TimerSystem.Has(this.vDr) && (TimerSystem_1.TimerSystem.Remove(this.vDr), this.vDr = void 0), !!(this.Jvf && GameplayAbilityVisionShowNew.MZo && GameplayAbilityVisionShowNew.MZo.Valid) && (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(t)?.GetComponent(0)?.GetCreatureDataId(), (i = Protocol_1.Aki.Protocol.scs.create()).xKn = [GameplayAbilityVisionShowNew.MZo.CreatureDataId], i.PKn = Protocol_1.Aki.Protocol.Fks.Proto_RemoveTypeForce, i.r5n = InputDefine_1.SKILL_ID_SHOW_VISION, i.YWn = t, (t = await Net_1.Net.CallAsync(27142, i)).G9n !== Protocol_1.Aki.Protocol.Q4n.KRs ? (ControllerHolder_1.ControllerHolder.ErrorCodeController.OpenErrorCodeTipView(t.G9n, 19429), !1) : (this.Jvf = void 0, GameplayAbilityVisionShowNew.MZo = void 0, this.Zvf = void 0, this.kZo = void 0, this.PlayerBuffComp?.RemoveBuff(CANNOT_SHOW_VISION_BUFF_ID, 1, "GameplayAbilityVisionShowNew"), this.dSe(), !0))
    }
    SetVisionEnable(i) {
        ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(GameplayAbilityVisionShowNew.MZo.Entity, i, "GameplayAbilityVisionSummon.SetVisionEnable", !0), void 0 === this.TQ_ && this.iyf()
    }
    get PlayerEntity() {
        var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId();
        return ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(i)
    }
    get PlayerTagComp() {
        return this.PlayerEntity?.GetComponent(215)
    }
    get PlayerBuffComp() {
        return this.PlayerEntity?.GetComponent(220)
    }
    F_f() {
        var i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        return !!i && !!(i = i.Entity.CheckGetComponent(242)) && "Motorcycle" === i.VehicleType
    }
    get TVf() {
        var i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (i) {
            i = i.Entity.CheckGetComponent(242);
            if (i && "Motorcycle" === i.VehicleType) {
                i = i.VehicleEntity?.CheckGetComponent(215);
                if (i) return i
            }
        }
    }
    mSe() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnEnterVehicle, this.M6l) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), this.GameplayTagComponent.HasTagAddOrRemoveListener(-1281364710, this.fZf) || this.GameplayTagComponent.AddTagAddOrRemoveListener(-1281364710, this.fZf), this.GameplayTagComponent.HasTagAddOrRemoveListener(508505238, this.fZf) || this.GameplayTagComponent.AddTagAddOrRemoveListener(508505238, this.fZf), this.F_f() && (this.GameplayTagComponent.HasTag(-1281364710) && (this.TVf?.AddTag(-1281364710), this.TJf = this.TVf), this.GameplayTagComponent.HasTag(508505238)) && (this.TVf?.AddTag(508505238), this.TJf = this.TVf)
    }
    dSe() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnEnterVehicle, this.M6l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnEnterVehicle, this.M6l), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnLeaveVehicle, this.E6l), this.Entity && this.GameplayTagComponent.HasTagAddOrRemoveListener(-1281364710, this.fZf) && this.GameplayTagComponent.RemoveTagAddOrRemoveListener(-1281364710, this.fZf), this.Entity && this.GameplayTagComponent.HasTagAddOrRemoveListener(508505238, this.fZf) && this.GameplayTagComponent.RemoveTagAddOrRemoveListener(508505238, this.fZf)
    }
}(exports.GameplayAbilityVisionShowNew = GameplayAbilityVisionShowNew).zvf = void 0, GameplayAbilityVisionShowNew.MZo = void 0;
//# sourceMappingURL=GameplayAbilityVisionShowNew.js.map