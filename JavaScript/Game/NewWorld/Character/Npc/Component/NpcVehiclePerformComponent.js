"use strict";
var __decorate = this && this.__decorate || function (e, r, t, i) {
    var n, o = arguments.length,
        s = o < 3 ? r : null === i ? i = Object.getOwnPropertyDescriptor(r, t) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) s = Reflect.decorate(e, r, t, i);
    else
        for (var h = e.length - 1; 0 <= h; h--)(n = e[h]) && (s = (o < 3 ? n(s) : 3 < o ? n(r, t, s) : n(r, t)) ||
            s);
    return 3 < o && s && Object.defineProperty(r, t, s), s
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NpcVehiclePerformComponent = void 0;
const RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    BaseVehiclePerformComponent_1 = require("../../../Vehicle/Common/BaseVehiclePerformComponent"),
    VehicleConfig_1 = require("../../../Vehicle/Common/VehicleConfig");
let NpcVehiclePerformComponent = class NpcVehiclePerformComponent extends BaseVehiclePerformComponent_1
    .BaseVehiclePerformComponent {
        constructor() {
            super(...arguments), this.ActorComp = void 0
        }
        OnStart() {
            return !!super.OnStart() && (this.ActorComp = this.Entity.GetComponent(3), this.CanBeenManipulated = !1,
                !!this.InitVehicleConfig())
        }
        InitVehicleConfig() {
            var e = this.LoadVehicleConfigAsset();
            return this.Config = new VehicleConfig_1.VehicleConfig(this.Entity, e), this.ConfigInternal = this
                .Config.DeepCopy(), this.Config.Init()
        }
        TryEnter(e, r) {
            return "Thunderbird" === this.VehicleType ? super.TryEnter(e, r) : !!this.EnterConditionCheck(e, r) && (
                this.Enter(e, r), !0)
        }
        TryEnterAtOnce(e, r, t = 0, i) {
            return this.EnterConditionCheck(e, r) ? (this.Enter(e, r), BaseVehiclePerformComponent_1
                .ALWAYS_SUCCESS_VEHICLE_PREPERFORM_HANDLE) : 0
        }
        Enter(e, r, t = !1) {
            if ("Thunderbird" !== this.VehicleType) {
                var i = e.GetComponent(0);
                if (i?.IsRole()) {
                    var n = ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(i.GetPlayerId());
                    if (!n) return;
                    n = n.DeepCopy();
                    n.EntityCreatureId = i.GetCreatureDataId(), n.VehicleCreatureId = this.ActorComp.CreatureData
                        .GetCreatureDataId(), n.Seat = r, ModelManager_1.ModelManager.VehicleModel
                        .UpdatePlayerVehicleData(n)
                }
            }
            super.Enter(e, r, t)
        }
        TryLeave(e, r = 0) {
            return "Thunderbird" === this.VehicleType ? super.TryLeave(e, r) : !!this.LeaveConditionCheck(e) && (
                this.Leave(e, r), !0)
        }
        TryLeaveAtOnce(e, r = 0, t, i) {
            return this.LeaveConditionCheck(e) ? (this.Leave(e, r), BaseVehiclePerformComponent_1
                .ALWAYS_SUCCESS_VEHICLE_PREPERFORM_HANDLE) : 0
        }
        Leave(e, r = 0, t = !1) {
            if ("Thunderbird" !== this.VehicleType) {
                var i = e.GetComponent(0);
                if (i?.IsRole()) {
                    i = ModelManager_1.ModelManager.VehicleModel.GetPlayerVehicleData(i.GetPlayerId());
                    if (!i) return;
                    i = i.DeepCopy();
                    i.VehicleCreatureId = 0, i.ExitType = r, ModelManager_1.ModelManager.VehicleModel
                        .UpdatePlayerVehicleData(i)
                }
            }
            super.Leave(e, r, t)
        }
        GetVehicleVelocity(e) {
            this.ActorComp && e.DeepCopy(this.ActorComp.ActorVelocityProxy)
        }
    };
NpcVehiclePerformComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(249)], NpcVehiclePerformComponent),
    exports.NpcVehiclePerformComponent = NpcVehiclePerformComponent;
//# sourceMappingURL=NpcVehiclePerformComponent.js.map
