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
        return r instanceof SunSpiritCrowdPerform_1.SunSpiritCrowdPerform ? (r.UpdateCtrlByCrowdAi(!0), r
            .UpdateForceSpawn(!1)) : (r = Transform_1.Transform.Create(), this.SunSpiritData
            .ChangeSunSpiritPerform(new SunSpiritCrowdPerform_1.SunSpiritCrowdPerform(this.SunSpiritData,
                this.Ceg(r) ? r : void 0, !0, !1))), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .OnSunSpiritOccupiedByPlayerChanged), !0
    }
    OnExit() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSunSpiritOccupiedByPlayerChanged)
    }
    peg(r) {
        var e, t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
        return !!t && !(!r || r.GetLocation()
            .IsZero() || !Global_1.Global.BaseCharacter?.CharacterActorComponent || !(e = ControllerHolder_1
                .ControllerHolder.CrowdAiController.CrowdAiSubsystem) || e.QueryUsablePositionForBoid(r
                .GetLocation()
                .ToUeVectorOld(), 0, t.AroundPlayerPosQueryBoidRadius, t.AroundPlayerPosQueryMaxTryCount)
            .IsZero())
    }
    Ceg(e) {
        var t = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfig();
        if (!t) return !1;
        var i = Global_1.Global.BaseCharacter?.CharacterActorComponent;
        if (!i) return !1;
        var n = this.SunSpiritData.Transform;
        if (n && this.peg(n)) e.Set(n.GetLocation(), n.GetRotation(), n.GetScale3D());
        else {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("SunSpirit", 39,
                "日灵: SunSpiritFlyingToPlayerState.GetInitTransform 当前位置不合法，重新查询角色附近的可用位置", [
                    "SpiritConfigId", this.SunSpiritData.ConfigId
                ]);
            let r = !1;
            var n = ControllerHolder_1.ControllerHolder.CrowdAiController.CrowdAiSubsystem;
            if (!n || (n = n.QueryUsablePositionForBoid(i.ActorLocationProxy.ToUeVectorOld(), t
                    .AroundPlayerPosQueryRadius, t.AroundPlayerPosQueryBoidRadius, t
                    .AroundPlayerPosQueryMaxTryCount))
                .IsZero() || (e.SetLocation(n), e.SetRotation(i.ActorQuatProxy), r = !0), !r) return Log_1.Log
                .CheckInfo() && Log_1.Log.Info("SunSpirit", 39,
                    "日灵: SunSpiritFlyingToPlayerState.GetInitTransform 查找角色附近的可用位置失败", ["SpiritConfigId",
                        this.SunSpiritData.ConfigId
                    ], ["TargetLocation", i.ActorLocationProxy]), !1
        }
        let r = ModelManager_1.ModelManager.SunSpiritModel?.GetSunSpiritConfigByConfigId(this.SunSpiritData
                .InstId, this.SunSpiritData.ConfigId)
            ?.SunSpiritScale ?? 1;
        return 0 === r && (r = 1), e.GetScale3D()
            .Set(r, r, r), !0
    }
}
exports.SunSpiritOccupiedByPlayerState = SunSpiritOccupiedByPlayerState;
//# sourceMappingURL=SunSpiritOccupiedByPlayerState.js.map
