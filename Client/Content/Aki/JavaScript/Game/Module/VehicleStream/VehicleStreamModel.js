"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleStreamModel = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    VehicleTeamById_1 = require("../../../Core/Define/ConfigQuery/VehicleTeamById"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector");
class VehicleStreamModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.EnableDebug = !1, this.EnableInteractionSinglePass = !1, this.EnableRotationOptimize = !0, this.TransportSystemInitDone = !1, this.SplineLocation = Vector_1.Vector.Create(), this.SplineRotation = Rotator_1.Rotator.Create(), this.BasisForwardVector = Vector_1.Vector.Create(), this.BasisUpVector = Vector_1.Vector.Create(), this.BasisRightVector = Vector_1.Vector.Create(), this.CacheVector = Vector_1.Vector.Create(), this.kUm = new Map, this.qUm = new Map, this.OUm = new Map, this._Bf = new Map, this.GUm = new Map, this.FUm = new Map, this.dvf = new Map
    }
    OnLeaveLevel() {
        return this.TransportSystemInitDone = !1, this.OUm.clear(), this._Bf.clear(), this.GUm.clear(), this.FUm.clear(), this.dvf.clear(), !0
    }
    GetAllVehicleTeam() {
        return this.kUm
    }
    GetVehicleTeam(e) {
        return this.kUm.get(e)
    }
    AddVehicleTeam(e, t) {
        this.kUm.set(e, t)
    }
    RemoveTeamMember(e) {
        var t = this.GetVehicleTeamMember(e);
        return !!t && (this.GetVehicleTeam(t.TeamId)?.RemoveVehicleMember(e), t.Destroy(), !0)
    }
    GetVehicleTeamMember(e) {
        return this.qUm.get(e)
    }
    OnAddVehicleTeamMember(e, t) {
        this.qUm.get(e) ? Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStream]VehicleStreamModel.OnAddVehicleTeamMember:同一个载具重复添加", ["vehicleCreatureDataId", e]) : this.qUm.set(e, t)
    }
    OnRemoveVehicleTeamMember(e) {
        this.qUm.delete(e)
    }
    AddIntersection(t, r) {
        if (this.OUm.get(t)) return !1;
        var i = [];
        for (let e = 0; e < r.Num(); e++) {
            var a = r.Get(e);
            this._Bf.set(a, t), i.push(a)
        }
        return this.OUm.set(t, i), !0
    }
    RecordCrossingRoadways(e, t) {
        if (this.GUm.get(e)) return !1;
        var r = [];
        for (let e = 0; e < t.Num(); e++) {
            var i = t.Get(e);
            r.push(i)
        }
        return this.GUm.set(e, r), !0
    }
    GetRelativePosition(e, t) {
        if (!(e <= 0)) {
            var r = VehicleTeamById_1.configVehicleTeamById.GetConfig(e);
            if (r) return Vector_1.Vector.Create(r?.PositionList[t]);
            Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStream]VehicleStreamModel.GetRelativePosition:找不到车队配置", ["id", e])
        }
    }
    EnterRoadway(e, t) {
        let r = this.FUm.get(e);
        r || (r = new Set, this.FUm.set(e, r)), r.add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "EnterRoadway", ["CreatureDataId", t], ["roadwayId", e])
    }
    ExitRoadway(e, t) {
        var r = this.FUm.get(e);
        r && 0 !== r.size && (r.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("VehicleStream", 18, "ExitRoadway", ["CreatureDataId", t], ["roadwayId", e])
    }
    GetAllVehicleInRoadway(e) {
        return this.FUm.get(e)
    }
    CheckIntersectionRoadwayOccupied(e) {
        if (this.EnableInteractionSinglePass && this.FUm.get(e)?.size) return !0;
        var t = this.GetIntersectionId(e),
            t = this.OUm.get(t);
        if (t)
            for (const r of t)
                if (r !== e && this.FUm.get(r)?.size) return !0;
        return !1
    }
    AddWaitTransportInitVehicle(e, t) {
        this.dvf.set(e, t)
    }
    GetWaitTransportInitVehicles() {
        return this.dvf
    }
    GetIntersectionId(e) {
        return this._Bf.get(e) ?? 0
    }
}
exports.VehicleStreamModel = VehicleStreamModel;
//# sourceMappingURL=VehicleStreamModel.js.map