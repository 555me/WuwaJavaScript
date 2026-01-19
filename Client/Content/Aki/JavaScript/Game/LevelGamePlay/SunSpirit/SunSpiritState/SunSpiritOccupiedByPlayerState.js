"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SunSpiritOccupiedByPlayerState = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Transform_1 = require("../../../../Core/Utils/Math/Transform"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    Global_1 = require("../../../Global"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SunSpiritCrowdPerform_1 = require("../SunSpiritPerform/SunSpiritCrowdPerform"),
    SunSpiritBaseState_1 = require("./SunSpiritBaseState");
class SunSpiritOccupiedByPlayerState extends SunSpiritBaseState_1.SunSpiritBaseState {
    constructor(r) {
        super(4, r)
    }
    OnEnter() {
        var r = this.SunSpiritData.GetSunSpiritPerform();
        return r instanceof SunSpiritCrowdPerform_1.SunSpiritCrowdPerform ? r.UpdateCtrlByCrowdAi(!0) : (r = Transform_1.Transform.Create(), this.Q9f(r), this.SunSpiritData.ChangeSunSpiritPerform(new SunSpiritCrowdPerform_1.SunSpiritCrowdPerform(this.SunSpiritData, r, !0))), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged), !0
    }
    OnExit() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged)
    }
    K9f(r) {
        var e, t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
        return !!t && !(!r || r.GetLocation().IsZero() || !Global_1.Global.BaseCharacter?.CharacterActorComponent || !(e = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem) || e.QueryUsablePositionForBoid(r.GetLocation().ToUeVectorOld(), 0, t.AroundPlayerPosQueryBoidRadius, t.AroundPlayerPosQueryMaxTryCount).IsZero())
    }
    Q9f(r) {
        var e = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
        if (!e) return !1;
        var t = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (!t) return !1;
        var i = this.SunSpiritData.Transform;
        i && this.K9f(i) ? r.Set(i.GetLocation(), i.GetRotation(), i.GetScale3D()) : (Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39, "日灵: SunSpiritFlyingToPlayerState.GetInitTransform 当前位置不合法，重新查询角色附近的可用位置", ["SpiritConfigId", this.SunSpiritData.ConfigId]), (i = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem) && !(i = i.QueryUsablePositionForBoid(t.ActorLocationProxy.ToUeVectorOld(), e.AroundPlayerPosQueryRadius, e.AroundPlayerPosQueryBoidRadius, e.AroundPlayerPosQueryMaxTryCount)).IsZero() && (r.SetLocation(i), r.SetRotation(t.ActorQuatProxy)), r.GetLocation().IsZero() && (Log_1.Log.CheckWarn() && Log_1.Log.Warn("SunSpirit", 39, "日灵: SunSpiritFlyingToPlayerState.GetInitTransform 查找角色附近的可用位置失败，使用角色位置替代", ["SpiritConfigId", this.SunSpiritData.ConfigId], ["TargetLocation", t.ActorLocationProxy]), r.SetLocation(t.ActorLocationProxy), r.SetRotation(t.ActorQuatProxy)));
        let n = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfigByConfigId(this.SunSpiritData.InstId, this.SunSpiritData.ConfigId)?.SunSpiritScale ?? 1;
        return 0 === n && (n = 1), r.GetScale3D().Set(n, n, n), !0
    }
}
exports.SunSpiritOccupiedByPlayerState = SunSpiritOccupiedByPlayerState;
//# sourceMappingURL=SunSpiritOccupiedByPlayerState.js.map