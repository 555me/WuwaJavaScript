"use strict";
var VehicleMovementSyncComponent_1, __decorate = this && this.__decorate || function (e, t, o, n) {
    var r, i = arguments.length,
        l = i < 3 ? t : null === n ? n = Object.getOwnPropertyDescriptor(t, o) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, t, o, n);
    else
        for (var s = e.length - 1; 0 <= s; s--)(r = e[s]) && (l = (i < 3 ? r(l) : 3 < i ? r(t, o, l) : r(t, o)) ||
            l);
    return 3 < i && l && Object.defineProperty(t, o, l), l
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleMovementSyncComponent = void 0;
const Time_1 = require("../../../../Core/Common/Time"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Net_1 = require("../../../../Core/Net/Net"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CombatLog_1 = require("../../../Utils/CombatLog"),
    BaseMovementSyncComponent_1 = require("../../Character/Common/Component/BaseMovementSyncComponent"),
    VehiclePathMoveController_1 = require("../Controller/VehiclePathMoveController"),
    MOTORCYCLE_MOVE_SYNC_INTERVAL = .3;
let VehicleMovementSyncComponent = VehicleMovementSyncComponent_1 =
    class VehicleMovementSyncComponent extends BaseMovementSyncComponent_1.BaseMovementSyncComponent {
        constructor() {
            super(...arguments), this.InputComp = void 0, this.VehicleMoveComp = void 0, this.PerformComp = void 0,
                this.Li_ = 0
        }
        OnStart() {
            return !!super.OnStart() && (this.InputComp = this.Entity.GetComponent(257), this.VehicleMoveComp = this
                .Entity.GetComponent(253), this.PerformComp = this.Entity.GetComponent(250), this
                .SingleModeSendInterval = this.GetSingleModeMoveSyncInterval(), !0)
        }
        DefaultEnableMovementSync() {
            return !0
        }
        GetCurrentMoveSample() {
            var e, t = super.GetCurrentMoveSample();
            return ModelManager_1.ModelManager.GameModeModel.IsMulti && (e = this.ActorComp.ActorVelocityProxy, t
                .f8n = {
                    X: e.X,
                    Y: e.Y,
                    Z: e.Z
                }), t
        }
        ApplyMoveSample(e, t, o, n, r, i, l, s, c, h, m) {
            super.ApplyMoveSample(e, t, o, n, r, i, l, s, c, h, m), this.MoveComp?.SetForceSpeed(n), this
                .VehicleMoveComp?.SetForceSpeed(n)
        }
        CustomAfterTickInternal(e) {
            var t, o = VehiclePathMoveController_1.VehiclePathMoveController.GetEntitySplineMoveInfo(this.Entity);
            o && "Motorcycle" !== this.PerformComp?.VehicleType ? Time_1.Time.NowSeconds - this.Li_ >=
                VehicleMovementSyncComponent_1.VehiclePathRatioSyncInterval && ((t = Protocol_1.Aki.Protocol.g0_
                        .create())
                    .F4n = this.ActorComp.CreatureData.GetCreatureDataId(), t.Ii_ = o.SplineId, t.Ti_ = 1e4 * o
                    .State.PathRatio, t.l8n = {
                        X: this.ActorComp.ActorLocationProxy.X,
                        Y: this.ActorComp.ActorLocationProxy.Y,
                        Z: this.ActorComp.ActorLocationProxy.Z
                    }, CombatLog_1.CombatLog.Info("Move", this.Entity, "SendSplineMove", ["Ratio", o.State
                        .PathRatio]), this.Li_ = Time_1.Time.NowSeconds, Net_1.Net.Call(21895, t, () => {})) : this
                .ActorComp?.CreatureData.IsVehicle() && super.CustomAfterTickInternal(e)
        }
        CollectSampleAndSend(e) {
            this.ActorComp?.CreatureData.IsVehicle() && super.CollectSampleAndSend(e)
        }
        HandleSplineMoveNotify(e, t) {
            VehiclePathMoveController_1.VehiclePathMoveController.GetEntitySplineMoveInfo(this.Entity) && (
                CombatLog_1.CombatLog.Info("Move", this.Entity, "ReceiveSplineMove", ["Ratio", 1e-4 * t]),
                VehiclePathMoveController_1.VehiclePathMoveController.SyncEntityPathRatio(this.Entity, e, 1e-4 *
                    t))
        }
        CustomPreTickInternal(e) {
            VehiclePathMoveController_1.VehiclePathMoveController.GetEntitySplineMoveInfo(this.Entity) || super
                .CustomPreTickInternal(e)
        }
        GetSingleModeMoveSyncInterval() {
            return "Motorcycle" !== this.PerformComp?.VehicleType ? 1 : MOTORCYCLE_MOVE_SYNC_INTERVAL
        }
    };
VehicleMovementSyncComponent.VehiclePathRatioSyncInterval = 2, VehicleMovementSyncComponent =
    VehicleMovementSyncComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(260)],
        VehicleMovementSyncComponent), exports.VehicleMovementSyncComponent = VehicleMovementSyncComponent;
//# sourceMappingURL=VehicleMovementSyncComponent.js.map
