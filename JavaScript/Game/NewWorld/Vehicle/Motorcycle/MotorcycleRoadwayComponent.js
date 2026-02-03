"use strict";
var __decorate = this && this.__decorate || function(t, e, i, o) {
    var r, s = arguments.length,
        n = s < 3 ? e : null === o ? o = Object.getOwnPropertyDescriptor(e, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(t, e, i, o);
    else
        for (var h = t.length - 1; 0 <= h; h--)(r = t[h]) && (n = (s < 3 ? r(n) : 3 < s ? r(e, i, n) : r(e, i)) || n);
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
        super(...arguments), this.Rne = void 0, this.bDg = !1, this.sqg = void 0, this.Hte = void 0, this.Lie = void 0, this.tLg = !1, this.BKs = Vector_1.Vector.Create(), this.aqg = (0, puerts_1.$ref)(void 0), this.zwf = new NearestRoadway, this.otg = t => {
            t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (void 0 !== this.Rne && this.Enable(this.Rne, DISABLE_REASON), this.Rne = void 0)
        }, this.E8f = t => {
            t.IsDriver && "Motorcycle" === t.VehicleType && t.IsRolePassenger(!0) && (this.Rne = this.Disable(DISABLE_REASON))
        }, this.mqg = () => {
            if (!this.bDg && this.tLg) {
                var t = (0, TransportDefine_1.getRoadwayAutopilotSprintConfig)(this.zwf.Roadway);
                if (1 === t || 2 === t) return void this.NHg()
            }
            this.VHg()
        }, this.dqg = (t, e) => {
            this.bDg = e
        }
    }
    get TransportSystem() {
        return this.sqg && this.sqg.IsValid() || (this.sqg = ControllerHolder_1.ControllerHolder.TransportController.GetTransportSystem()), this.sqg
    }
    static get Dependencies() {
        return [247, 217]
    }
    OnStart() {
        return this.Hte = this.Entity.GetComponent(247), this.Lie = this.Entity.GetComponent(217), this.Lie?.ListenForTagAddOrRemove(motorBanRoadUnlimitedNitroTag, this.dqg), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.otg), EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.E8f), !0
    }
    OnEnd() {
        return this.Hte = void 0, this.Lie?.RemoveTagAddOrRemoveListener(motorBanRoadUnlimitedNitroTag, this.dqg), this.Lie = void 0, EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenEntered, this.otg), EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnVehicleBeenLeaved, this.E8f), !0
    }
    OnTick(t) {
        this.UJf(), this.mqg()
    }
    UJf() {
        if (this.Hte && !this.BKs.Equals(this.Hte.ActorLocationProxy, 1)) {
            var e = this.TransportSystem;
            if (e && e.IsValid()) {
                this.BKs.DeepCopy(this.Hte.ActorLocationProxy);
                e = e.D_GetNearestRoadwayAtWorldPosition(this.BKs.ToUeVector(!0), this.aqg, void 0, void 0, !0, 3001);
                let t = void 0;
                e && (t = (0, puerts_1.$unref)(this.aqg)), this.SetNearestRoadway(t, e)
            }
        }
    }
    NHg() {
        this.Lie?.HasTag(motorRoadUnlimitedNitroTag) || this.Lie?.AddTag(motorRoadUnlimitedNitroTag)
    }
    VHg() {
        this.Lie?.HasTag(motorRoadUnlimitedNitroTag) && this.Lie?.RemoveTag(motorRoadUnlimitedNitroTag)
    }
    GetNearestRoadway() {
        return this.zwf
    }
    SetNearestRoadway(t, e) {
        e && t && this.Hte ? (this.zwf.NearestPos || (this.zwf.NearestPos = Vector_1.Vector.Create()), this.zwf.NearestPos.FromUeVector(t), this.zwf.Roadway = e, t = Vector_1.Vector.DistSquared(this.zwf.NearestPos, this.Hte.ActorLocationProxy), e = e.Width / 2 + ModelManager_1.ModelManager.AutoPilotModel.AutoPilotRoadWayWidthOffset, e = Math.pow(e, 2), this.tLg = !(e < t)) : this.tLg = !1
    }
    GetIsOnNearestRoadway() {
        return this.tLg
    }
};
MotorcycleRoadWayComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(348)], MotorcycleRoadWayComponent), exports.MotorcycleRoadWayComponent = MotorcycleRoadWayComponent;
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