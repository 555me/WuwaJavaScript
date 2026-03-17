"use strict";
var __decorate = this && this.__decorate || function(e, t, i, o) {
    var n, s = arguments.length,
        r = s < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, o);
    else
        for (var _ = e.length - 1; 0 <= _; _--)(n = e[_]) && (r = (s < 3 ? n(r) : 3 < s ? n(t, i, r) : n(t, i)) || r);
    return 3 < s && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SceneItemQuantumDoorComponent = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../Core/Entity/RegisterComponent"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../Core/Utils/FNameUtil"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    FollowUtils_1 = require("../Character/Common/Component/Abilities/Follow/FollowUtils"),
    IFollow_1 = require("../Character/Common/Component/Abilities/Follow/IFollow"),
    HIT_CD = 1600,
    FOLLOW_SHOOTER_ID = 24000039,
    DOOR_HIT_AK_EVENT_NAME = "play_interact_space_station_role_dead";
let SceneItemQuantumDoorComponent = class SceneItemQuantumDoorComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.vtn = void 0, this.Hte = void 0, this.YFg = void 0, this.JFg = void 0, this.zFg = void 0, this.xXt = 0, this.ZFg = void 0, this.eNg = void 0, this.tNg = void 0, this.Nmn = (e, t) => {
            t === ControllerHolder_1.ControllerHolder.RoleTriggerController.GetMyRoleTrigger() && (this.JFg || (this.iNg(), this.JFg)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "[SceneItemQuantumDoorComponent.OnActorOverlapCallback] 玩家Overlap触发"), e ? (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh) || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh), t = this.rNg(), this.JFg.SetScalarParameterValueOnMaterials(this.ZFg, t ? 1 : 0)) : (EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh), this.JFg.SetScalarParameterValueOnMaterials(this.ZFg, 0)))
        }, this.oNg = (e, t) => {
            t === Global_1.Global.BaseCharacter.CharacterActorComponent.Owner && void 0 === this.zFg && (this.JFg || (this.iNg(), this.JFg)) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "[SceneItemQuantumDoorComponent.OnActorHitCallback] 玩家Hit触发"), this.xXt = 0, t = Global_1.Global.BaseCharacter.CharacterActorComponent.ActorLocation.op_ToVector(), this.JFg.SetVectorParameterValueOnMaterials(this.eNg, t), AudioSystem_1.AudioSystem.PostEvent(DOOR_HIT_AK_EVENT_NAME, this.YFg), this.zFg = TimerSystem_1.TimerSystem.Forever(e => {
                1 <= this.xXt ? (TimerSystem_1.TimerSystem.Remove(this.zFg), this.zFg = void 0) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "[SceneItemQuantumDoorComponent.Progress] 涟漪进度", ["Progress", this.xXt]), this.xXt += e / HIT_CD, this.xXt = Math.min(this.xXt, 1), this.JFg.SetScalarParameterValueOnMaterials(this.tNg, this.xXt))
            }, TimerSystem_1.MIN_TIME))
        }, this.xrh = e => {
            var t;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("SceneItem", 93, "[SceneItemQuantumDoorComponent.OnConditionListenCallback] 范围内辅助机状态改变", ["isEnable", e]), (this.JFg || (this.iNg(), this.JFg)) && (t = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(), t = FollowUtils_1.FollowUtils.GetPlayerFollowShooter(t)) && (t = t.Entity?.GetComponent(0)?.SummonCfgId === FOLLOW_SHOOTER_ID, this.JFg.SetScalarParameterValueOnMaterials(this.ZFg, t && e ? 1 : 0))
        }
    }
    OnStart() {
        return this.vtn = this.Entity.GetComponent(91), this.Hte = this.Entity.GetComponent(215), this.vtn && this.Hte ? (this.ZFg = FNameUtil_1.FNameUtil.GetDynamicFName("Passable"), this.eNg = FNameUtil_1.FNameUtil.GetDynamicFName("HitPositionWS"), this.tNg = FNameUtil_1.FNameUtil.GetDynamicFName("DiffusionProgress"), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 93, "[QuantumDoorComp] 组件缺失"), !1)
    }
    OnEnd() {
        return EventSystem_1.EventSystem.HasWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn) && EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnActorInOutRangeLocal, this.Nmn), this.YFg && (this.YFg.OnActorHit.Clear(), this.YFg = void 0), this.zFg && (TimerSystem_1.TimerSystem.Remove(this.zFg), this.zFg = void 0), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnPlayerFollowerEnableChange, this.xrh), !0
    }
    iNg() {
        if (!this.YFg || !this.YFg.IsValid()) {
            var e = this.Hte.GetMainCollisionActor();
            if (e && (this.YFg = e, this.YFg.OnActorHit.Add(this.oNg), !this.JFg)) {
                e = this.YFg?.GetComponentByClass(UE.StaticMeshComponent.StaticClass());
                if (e instanceof UE.StaticMeshComponent) return void(this.JFg = e)
            }
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("SceneItem", 93, "[QuantumDoorComp] 静态网格体组件缺失")
    }
    rNg() {
        var e = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
            e = FollowUtils_1.FollowUtils.GetPlayerFollowHandler(e, IFollow_1.EPlayerFollowerHandlerType.FollowShooter);
        return !(!e || !e.IsFollowShooterEnable()) && (e.GetFollowShooter()?.Entity?.GetComponent(0))?.SummonCfgId === FOLLOW_SHOOTER_ID
    }
};
SceneItemQuantumDoorComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(347)], SceneItemQuantumDoorComponent), exports.SceneItemQuantumDoorComponent = SceneItemQuantumDoorComponent;
//# sourceMappingURL=SceneItemQuantumDoorComponent.js.map