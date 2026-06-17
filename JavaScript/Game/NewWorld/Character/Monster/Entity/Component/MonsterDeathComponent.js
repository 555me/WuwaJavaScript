"use strict";
var __decorate = this && this.__decorate || function (e, t, i, s) {
    var r, n = arguments.length,
        o = n < 3 ? t : null === s ? s = Object.getOwnPropertyDescriptor(t, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) o = Reflect.decorate(e, t, i, s);
    else
        for (var h = e.length - 1; 0 <= h; h--)(r = e[h]) && (o = (n < 3 ? r(o) : 3 < n ? r(t, i, o) : r(t, i)) ||
            o);
    return 3 < n && o && Object.defineProperty(t, i, o), o
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MonsterDeathComponent = void 0;
const UE = require("ue"),
    Json_1 = require("../../../../../../Core/Common/Json"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    GameplayTagUtils_1 = require("../../../../../../Core/Utils/GameplayTagUtils"),
    IEntity_1 = require("../../../../../../UniverseEditor/Interface/IEntity"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    SceneTeamController_1 = require("../../../../../Module/SceneTeam/SceneTeamController"),
    BaseDeathComponent_1 = require("../../../Common/Component/Abilities/BaseDeathComponent"),
    CharacterUnifiedStateTypes_1 = require("../../../Common/Component/Abilities/CharacterUnifiedStateTypes"),
    MonsterDeathEffectMachine_1 = require("../../Logics/MonsterDeathEffectMachine"),
    DIE_IN_AIE_REMOVE_DELAY = 5e3;
let MonsterDeathComponent = class MonsterDeathComponent extends BaseDeathComponent_1.BaseDeathComponent {
    constructor() {
        super(...arguments), this.Xte = void 0, this.sDe = void 0, this.s7r = void 0, this.Sim = void 0, this
            .DeathTagTask = void 0, this.DeathTimerTask = void 0, this.OnDeathEnded = () => {
                this.ClearDeathTasks(), this.Xte?.Valid && (this.Xte.AddTag(1963731483), this.Xte.AddTag(-
                        208062360)), this.Entity.Disable("[DeathComponent.SetActive] 死亡隐藏"), this.Entity
                    .GetComponent(49)
                    ?.CancelForceDisableAnimOptimization(6), EventSystem_1.EventSystem.Emit(EventDefine_1
                        .EEventName.DropItemStarted, this.Entity?.Id), ControllerHolder_1.ControllerHolder
                    .CreatureController.DelayRemoveEntityFinished(this.Entity)
            }, this.zpe = () => {
                this.IsDeadInternal || this.Bml()
            }
    }
    OnInit() {
        return this.Xte = this.Entity.CheckGetComponent(221), !0
    }
    OnStart() {
        var e, t;
        return !!super.OnStart() && (this.Entity.CheckGetComponent(0)
            ?.GetLivingStatus() === Protocol_1.Aki.Protocol.JEs.Proto_Dead && this.ExecuteDeath(void 0), (
                e = this.Entity.GetComponent(1)
                ?.Owner)
            ?.IsValid() && (e = e.GetComponentByClass(UE.KuroRegionDetectComponent.StaticClass()), t =
                ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.Entity.Id), e) && t && (this
                .sDe = t, EventSystem_1.EventSystem.AddWithTarget(t, EventDefine_1.EEventName.RemoveEntity,
                    this.zpe)), !0)
    }
    OnClear() {
        return this.ClearDeathTasks(), this.sDe && (EventSystem_1.EventSystem.HasWithTarget(this.sDe,
                    EventDefine_1.EEventName.RemoveEntity, this.zpe) && EventSystem_1.EventSystem
                .RemoveWithTarget(this.sDe, EventDefine_1.EEventName.RemoveEntity, this.zpe), this.sDe = void 0
                ), this.Sim && (this.Sim.Clear(), this.Sim = void 0), !0
    }
    ExecuteDeath(e) {
        return !!super.ExecuteDeath(e) && (SceneTeamController_1.SceneTeamController.EmitEvent(this.Entity,
                EventDefine_1.EEventName.CharOnRoleDeadBefore), this.Entity.GetComponent(188)
            ?.RemoveBuffByEffectType(36, "实体死亡移除冰冻buff"), this.Xte.AddTag(1008164187), this.Entity
            .GetComponent(194)
            ?.DetachFromHost(!0, !1, !1), this.Entity.GetComponent(45)
            ?.StopAllSkills("MonsterDeathComponent.ExecuteDeath"), this.Entity.GetComponent(114)
            ?.ResetCharState(), this.Entity.GetComponent(188)
            ?.RemoveAllDurationBuffs("实体死亡清理持续型buff"), this.Xte?.HasTag(563345536) && (this.Entity
                .GetComponent(1)
                ?.Owner)
            ?.SetActorEnableCollision(!1), this.PlayDeathAnimation(e), this.Bml(), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.CharOnRoleDead, this.Entity.Id), EventSystem_1.EventSystem
            .EmitWithTarget(this.Entity, EventDefine_1.EEventName.CharOnRoleDeadTargetSelf), !0)
    }
    PlayDeathAnimation(i) {
        if (!ModelManager_1.ModelManager.DeadReviveModel.SkipDeathAnim && !this.Xte?.HasTag(-1943786195) && this
            .MontageComponent?.Valid && this.Entity.IsInit && this.Entity.Active) {
            if (!this.xzd() && !this.TryPlayDeathMontageWithTag(this.OnDeathEnded, i, !0)) {
                var e = this.Entity.GetComponent(114)
                    ?.PositionState;
                if (e === CharacterUnifiedStateTypes_1.ECharPositionState.Water) this.PlayDeathMontageWithType(
                    1, this.OnDeathEnded, i, !0);
                else {
                    if (e === CharacterUnifiedStateTypes_1.ECharPositionState.Air) {
                        if (this.Xte?.HasTag(31862857)) return this.DeathTagTask = this.Xte
                            .ListenForTagAddOrRemove(31862857, (e, t) => {
                                t || (this.HasDeathMontage(3) ? this.PlayDeathMontageWithType(3, this
                                    .OnDeathEnded, i, !0) : this.OnDeathEnded())
                            }), void(this.DeathTimerTask = TimerSystem_1.TimerSystem.Delay(this
                                .OnDeathEnded, DIE_IN_AIE_REMOVE_DELAY));
                        if (this.HasDeathMontage(2)) return void this.PlayDeathMontageWithType(2, this
                            .OnDeathEnded, i, !0)
                    } else if (e === CharacterUnifiedStateTypes_1.ECharPositionState.Ground && this
                        .HasDeathMontage(0)) return void this.PlayDeathMontageWithType(0, this.OnDeathEnded, i,
                        !0);
                    this.OnDeathEnded()
                }
            }
        } else this.OnDeathEnded()
    }
    ClearDeathTasks() {
        this.s7r?.EndTask(), this.s7r = void 0, this.DeathTagTask?.EndTask(), this.DeathTagTask = void 0, this
            .DeathTimerTask?.Remove(), this.DeathTimerTask = void 0
    }
    Bml() {
        var e = this.Entity.GetComponent(1)
            ?.Owner;
        e?.IsValid() && (e = e.GetComponentByClass(UE.KuroRegionDetectComponent.StaticClass())) && e
            .ResetEventTargets()
    }
    xzd() {
        var e = this.Bzd();
        return !!e && (this.Sim = new MonsterDeathEffectMachine_1.MonsterDeathEffectMachine, this.Sim.Init(this
            .Entity, e, this.OnDeathEnded), this.Sim.Play(), !0)
    }
    Bzd() {
        var t = this.Entity.GetComponent(0)
            ?.GetMonsterComponent();
        if (t) {
            t = t.PerformConfig?.ShowOnDeath?.EffectId;
            if (t) {
                t = ConfigManager_1.ConfigManager.MonsterInfoConfig.GetMonsterDeathEffectConfig(t);
                if (t) {
                    t = Json_1.Json.Parse(t.Data);
                    if (t.Type === IEntity_1.EEffectConfigType.Death) return t;
                    var i = t;
                    let e = -1;
                    for (const s of i.EffectGroup)
                        if (0 === s.Tag.length) - 1 === e && (e = i.EffectGroup.indexOf(s));
                        else if (this.Xte?.HasTag(GameplayTagUtils_1.GameplayTagUtils.GetTagIdByName(s.Tag)))
                        return s.EffectConfig;
                    return -1 !== e ? i.EffectGroup[e].EffectConfig : void 0
                }
            }
        }
    }
};
MonsterDeathComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(197)], MonsterDeathComponent), exports
    .MonsterDeathComponent = MonsterDeathComponent;
//# sourceMappingURL=MonsterDeathComponent.js.map
