"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelEventClientTeleportVehicle = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Global_1 = require("../../Global"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase"),
    LevelGeneralNetworks_1 = require("../LevelGeneralNetworks");
class LevelEventClientTeleportVehicle extends LevelGeneralBase_1.LevelEventBase {
    constructor() {
        super(...arguments), this.OPt = void 0, this.hpl = !1, this.FUf = void 0, this._pl = () => {
            var e, t, o, r, l;
            this.OPt && Global_1.Global.BaseCharacter?.IsValid() && (e = Global_1.Global.BaseCharacter
                .CharacterActorComponent) && (e = e.Entity.CheckGetComponent(246)
                .VehicleEntity) && (l = (t = e.GetComponent(254))
                .Entity.GetComponent(74), (this.FUf = l) && (l.CollectSampleAndSend(!0), o = l
                    .GetEnableMovementSync(), this.hpl = o) && l.SetEnableMovementSync(!1), o = this.OPt
                .Pos, l = this.OPt.Rot, o = Vector_1.Vector.Create(o.X ?? 0, o.Y ?? 0, o.Z ?? 0), r =
                Rotator_1.Rotator.Create(), l ? (r.Pitch = l.X ?? 0, r.Yaw = l.Y ?? 0, r.Roll = l.Z ??
                    0) : (l = t.ActorRotationProxy, r.Pitch = l?.Pitch ?? 0, r.Yaw = l?.Yaw ?? 0, r
                    .Roll = l?.Roll ?? 0), this.MTg(e.GetComponent(0)
                    .GetCreatureDataId(), o, r)) ? (Log_1.Log.CheckInfo() && Log_1.Log.Info(
                    "LevelEvent", 79, "开始客户端载具传送", ["开始位置", Global_1.Global.BaseCharacter
                        .CharacterActorComponent?.ActorLocationProxy
                    ], ["目标位置", o], ["开始旋转", Global_1.Global.BaseCharacter.CharacterActorComponent
                        ?.ActorRotationProxy
                    ], ["目标旋转", r], ["原因", "LevelEventClientTeleportVehicle"]), ControllerHolder_1
                .ControllerHolder.TeleportController.TeleportPlayerInVehicle({
                    ClientReason: "LevelEventClientTeleportVehicle",
                    TargetPosition: o.ToUeVector(),
                    TargetRotation: r,
                    NeedRequestToServer: !1
                })
                .finally(this.cpl)) : (this.cpl(), this.FinishExecute(!1))
        }, this.cpl = () => {
            this.FinishExecute(!0), Global_1.Global.BaseCharacter?.IsValid() && this.hpl && (this.FUf
                ?.SetEnableMovementSync(!0), this.hpl = !1)
        }
    }
    ExecuteNew(e, t) {
        this.OPt = e, this.OPt && Global_1.Global.BaseCharacter?.IsValid() ? ModelManager_1.ModelManager
            .TeleportModel.IsTeleport ? (Log_1.Log.CheckError() && Log_1.Log.Error("Teleport", 79,
                "当前正处于传送过程中，无法进行客户端先行传送", ["ActionId", this.ActionIndex]), this.FinishExecute(!1)) :
            TimerSystem_1.GameplayTimerSystem.Delay(() => {
                this._pl()
            }, 100) : this.FinishExecute(!1)
    }
    MTg(t, o, r) {
        return LevelGeneralNetworks_1.LevelGeneralNetworks.RequestClientTeleportVehicle(t, o, r, e => {
            e && e.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs || Log_1.Log.CheckError() && Log_1.Log.Error(
                "LevelEvent", 79, "客户端传送请求载具传送失败", ["VehicleServerEntityId", t], ["ActionId", this
                    .ActionIndex
                ], ["Location", o], ["Rotation", r])
        }), !0
    }
}
exports.LevelEventClientTeleportVehicle = LevelEventClientTeleportVehicle;
//# sourceMappingURL=LevelEventClientTeleportVehicle.js.map
