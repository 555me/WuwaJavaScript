"use strict";
var __decorate = this && this.__decorate || function (t, e, i, o) {
    var r, s = arguments.length,
        n = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(e, i, n) : r(e, i)) ||
            n);
    return 3 < s && n && Object.defineProperty(e, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NearestRoadway = exports.MotorcycleRoadWayComponent = void 0;
const puerts_1 = require("puerts"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    TransportDefine_1 = require("../../../Module/Transport/TransportDefine"),
    DISABLE_REASON = "OnVehicleBeenEntered",
    motorRoadUnlimitedNitroTag = 1909821484,
    motorBanRoadUnlimitedNitroTag = -1512852789;
let MotorcycleRoadWayComponent = class MotorcycleRoadWayComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Rne = void 0, this.DDg = !1, this.qqg = void 0, this.Hte = void 0, this.Lie =
            void 0, this.nLg = !1, this.BKs = Vector_1.Vector.Create(), this.Oqg = (0, puerts_1.$ref)(void 0),
            this.Jwf = new NearestRoadway, this.ntg = t => {
                t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (void 0 !== this.Rne &&
                    this.Enable(this.Rne, DISABLE_REASON), this.Rne = void 0)
            }, this.IVf = t => {
                t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (this.Rne = this
                    .Disable(DISABLE_REASON))
            }, this.$qg = () => {
                if (!this.DDg && this.nLg) {
                    var t = (0, TransportDefine_1.getRoadwayAutopilotSprintConfig)(this.Jwf.Roadway);
                    if (1 === t || 2 === t) return void this.hrC()
                }
                this.lrC()
            }, this.jqg = (t, e) => {
                this.DDg = e
            }
    }
    get TransportSystem() {
        return this.qqg && this.qqg.IsValid() || (this.qqg = ControllerHolder_1.ControllerHolder
            .TransportController.GetTransportSystem()), this.qqg
    }
    static get Dependencies() {
        return [251, 221]
    }
    OnStart() {
        return this.Hte = this.Entity.GetComponent(251), this.Lie = this.Entity.GetComponent(221), this.Lie
            ?.ListenForTagAddOrRemove(motorBanRoadUnlimitedNitroTag, this.jqg), EventSystem_1.EventSystem
            .AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1
            .EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), !0
    }
    OnEnd() {
        return this.Hte = void 0, this.Lie?.RemoveTagAddOrRemoveListener(motorBanRoadUnlimitedNitroTag, this
            .jqg), this.Lie = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1
            .EEventName.OnVehicleBeenEntered, this.ntg), EventSystem_1.EventSystem.RemoveWithTarget(this
            .Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.IVf), !0
    }
    OnTick(t) {
        this.xJf(), this.$qg()
    }
    xJf() {
        if (this.Hte && !this.BKs.Equals(this.Hte.ActorLocationProxy, 1)) {
            var e = this.TransportSystem;
            if (e && e.IsValid()) {
                this.BKs.DeepCopy(this.Hte.ActorLocationProxy);
                e = e.D_GetNearestRoadwayAtWorldPosition(this.BKs.ToUeVector(!0), this.Oqg, void 0, void 0, !0,
                    3001);
                let t = void 0;
                e && (t = (0, puerts_1.$unref)(this.Oqg)), this.SetNearestRoadway(t, e)
            }
        }
    }
    hrC() {
        this.Lie?.HasTag(motorRoadUnlimitedNitroTag) || this.Lie?.AddTag(motorRoadUnlimitedNitroTag)
    }
    lrC() {
        this.Lie?.HasTag(motorRoadUnlimitedNitroTag) && this.Lie?.RemoveTag(motorRoadUnlimitedNitroTag)
    }
    GetNearestRoadway() {
        return this.Jwf
    }
    SetNearestRoadway(t, e) {
        e && t && this.Hte ? (this.Jwf.NearestPos || (this.Jwf.NearestPos = Vector_1.Vector.Create()), this.Jwf
                .NearestPos.FromUeVector(t), this.Jwf.Roadway = e, t = Vector_1.Vector.DistSquared(this.Jwf
                    .NearestPos, this.Hte.ActorLocationProxy), e = e.Width / 2 + ModelManager_1.ModelManager
                .AutoPilotModel.AutoPilotRoadWayWidthOffset, e = Math.pow(e, 2), this.nLg = !(e < t)) : this
            .nLg = !1
    }
    GetIsOnNearestRoadway() {
        return this.nLg
    }
};
MotorcycleRoadWayComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(362)], MotorcycleRoadWayComponent),
    exports.MotorcycleRoadWayComponent = MotorcycleRoadWayComponent;
class NearestRoadway {
    constructor() {
        this.NearestPos = Vector_1.Vector.Create(), this.Roadway = void 0
    }
    ClearObject() {
        return this.NearestPos.Reset(), !(this.Roadway = void 0)
    }
}
exports.NearestRoadway = NearestRoadway;
//# sourceMappingURL=MotorcycleRoadwayComponent.js.map
