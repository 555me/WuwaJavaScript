"use strict";
var __decorate = this && this.__decorate || function (e, t, n, o) {
    var i, r = arguments.length,
        a = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, n) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(e, t, n, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(i = e[s]) && (a = (r < 3 ? i(a) : 3 < r ? i(t, n, a) : i(t, n)) ||
            a);
    return 3 < r && a && Object.defineProperty(t, n, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GodKingFrequencyControllerComponent = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    IAction_1 = require("../../../../../UniverseEditor/Interface/IAction"),
    IComponent_1 = require("../../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../../../World/Define/WaitEntityTask"),
    SceneItemMoveComponent_1 = require("./SceneItemMoveComponent"),
    EACH_WAIT_ENTITY_OVER_TIME = 3e4;
let GodKingFrequencyControllerComponent = class GodKingFrequencyControllerComponent extends EntityComponent_1
    .EntityComponent {
        constructor() {
            super(...arguments), this.Lo = void 0, this.fld = void 0, this.xie = (e, t) => {
                this.gld(!0)
            }
        }
        get Cld() {
            return ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.Lo.GodKingFrequencyEntity)
        }
        static get Dependencies() {
            return [0]
        }
        OnInitData(e) {
            var t = this.Entity?.CheckGetComponent(0);
            return !!t && !!(t = t.GetPbEntityInitData()) && (this.Lo = (0, IComponent_1.getComponent)(t
                .ComponentsData, "GodKingFrequencyControllerComponent"), !!this.Lo)
        }
        OnStart() {
            return this.pld(), this.vld(), this.gld(!0), this.Vr(), !0
        }
        OnEnd() {
            return this.gld(!1), this.yld(), !0
        }
        Vr() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnChangeRole, this.xie)
        }
        yld() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnChangeRole, this.xie), EventSystem_1
                .EventSystem.RemoveAllTargetUseKey(this)
        }
        $ne() {
            this.OnEnd()
        }
        gld(e) {
            var t;
            ModelManager_1.ModelManager.AvoidanceModel.UseRVOAvoidance && (t = ModelManager_1.ModelManager
                    .SceneTeamModel.GetCurrentEntity)
                ?.Valid && t.Entity?.Valid && (t = t.Entity.CheckGetComponent(192)) && t.CharacterMovement && (t
                    .CharacterMovement.SetAvoidanceGroupMask(ModelManager_1.ModelManager.AvoidanceModel
                        .PlayerAvoidanceGroupMask), t.CharacterMovement.GetCharacterOwner() ? t.CharacterMovement
                    .SetAvoidanceEnabled(e) : Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                        "[GodKingFrequencyControllerComponent.SetAvoidanceEnabled] OnStart调用的时机太早了"))
        }
        Sld(e) {
            e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            if (e?.Valid && e.Entity?.Valid) {
                e = e.Entity.CheckGetComponent(1);
                if (e) return e.ActorLocationProxy
            }
        }
        Mld(n) {
            if (!this.Cld?.Valid) return !1;
            const o = this.Cld.Entity?.CheckGetComponent(142);
            var e;
            return !!o && !!(e = this.Sld(n)) && (e = new SceneItemMoveComponent_1.MoveTarget(e, this.Lo
                .MaxFlyTime), o.AddStopMoveCallback(() => {
                    o.ClearStopMoveCallback();
                    var e, t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(n);
                    t?.Valid && this.Eld(n, IAction_1.entityStateConfig.呓语雕像状态.破坏阶段4) ? (e = (this.fld = t)
                            .Entity?.CheckGetComponent(93)) && e.IsOverlappingPlayer() && this.Ild(t, !0) :
                        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72,
                            "[GodKingFrequencyControllerComponent.TryMoveToStatue] 目标雕塑实体已经无了")
                }), this.fld = void 0, o.AddMoveTarget(e), !0)
        }
        Eld(e, t) {
            var e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(e);
            return !!(e?.Valid && e.Entity?.Valid && (e = (e = e.Entity.CheckGetComponent(147)) &&
                GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e.StateTagId)) && e !== t)
        }
        Ild(e, t) {
            if (t && e === this.fld) {
                var n = [];
                for (const o of this.Lo.StatueEntityIdList) o !== this.fld.PbDataId && this.Eld(o, IAction_1
                    .entityStateConfig.呓语雕像状态.破坏阶段4) && n.push(o);
                0 === n.length ? (Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelPlay", 72,
                        "[GodKingFrequencyControllerComponent.StatueOnMyPlayerInOutRangeLocal] 没找到可去的其他雕塑"),
                    this.$ne()) : (t = MathUtils_1.MathUtils.GetRandomItem(n), this.Mld(t))
            }
        }
        vld() {
            WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId("[GodKingFrequencyControllerComponent] 等待雕像实体创建",
                this.Lo.StatueEntityIdList, e => {
                    if (e)
                        for (const n of this.Lo.StatueEntityIdList) {
                            var t = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(n);
                            t && t.Entity?.Valid && EventSystem_1.EventSystem.AddWithTargetUseHoldKey(this, t
                                .Entity, EventDefine_1.EEventName.OnMyPlayerInOutRangeLocal, this.Ild.bind(
                                    this, t))
                        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                            "[GodKingFrequencyControllerComponent.InitStatues] 等待雕像实体创建超时")
                }, EACH_WAIT_ENTITY_OVER_TIME * this.Lo.StatueEntityIdList.length, !1)
        }
        pld() {
            const t = [this.Lo.GodKingFrequencyEntity, this.Lo.InitialAttachStatue];
            WaitEntityTask_1.WaitEntityTask.CreateWithPbDataId(
                "[GodKingFrequencyControllerComponent] 等待神王频率和初始附着雕像实体", t, e => {
                    if (e) {
                        e = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(this.Lo
                                .GodKingFrequencyEntity)
                            ?.Entity?.CheckGetComponent(1);
                        if (e) {
                            let t = this.Lo.InitialAttachStatue;
                            if (!this.Eld(this.Lo.InitialAttachStatue, IAction_1.entityStateConfig.呓语雕像状态
                                .破坏阶段4)) {
                                let e = !1;
                                for (const i of this.Lo.StatueEntityIdList)
                                    if (i !== this.Lo.InitialAttachStatue && this.Eld(i, IAction_1
                                            .entityStateConfig.呓语雕像状态.破坏阶段4)) {
                                        t = i, e = !0;
                                        break
                                    } if (!e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay",
                                    72,
                                    "[GodKingFrequencyControllerComponent.InitAttachStatue] 无法找到初始附着的有效雕像"
                                    ))
                            }
                            var n = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t),
                                o = n?.Entity?.CheckGetComponent(1);
                            o && (e?.SetActorLocation(o.ActorLocation,
                                "[GodKingFrequencyControllerComponent] 初始附着雕像"), this.fld = n)
                        }
                    } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 72,
                        "[GodKingFrequencyControllerComponent.InitAttachStatue] 实体们创建超时或者已经被销毁", [
                            "EntityId", this.Entity.Id
                        ], ["PbDataIds", t])
                }, EACH_WAIT_ENTITY_OVER_TIME * t.length, !1)
        }
    };
GodKingFrequencyControllerComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(324)],
        GodKingFrequencyControllerComponent), exports.GodKingFrequencyControllerComponent =
    GodKingFrequencyControllerComponent;
//# sourceMappingURL=GodKingFrequencyControllerComponent.js.map
