"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.VehicleStreamModel = void 0;
const Log_1 = require("../../../Core/Common/Log");
VehicleTeamById_1 = require("../../../Core/Define/ConfigQuery/VehicleTeamById");
ModelBase_1 = require("../../../Core/Framework/ModelBase");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
class VehicleStreamModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.EnableDebug = !1;
        this.EnableInteractionSinglePass = !1;
        this.EnableRotationOptimize = !0;
        this.TransportSystemInitDone = !1;
        this.SplineLocation = Vector_1.Vector.Create();
        this.SplineRotation = Rotator_1.Rotator.Create();
        this.BasisForwardVector = Vector_1.Vector.Create();
        this.BasisUpVector = Vector_1.Vector.Create();
        this.BasisRightVector = Vector_1.Vector.Create();
        this.CacheVector = Vector_1.Vector.Create();
        this.lxm = new Map;
        this._xm = new Map;
        this.uxm = new Map;
        this.tNf = new Map;
        this.cxm = new Map;
        this.dxm = new Map;
        this.qMf = new Map
    }
    OnLeaveLevel()
    {

        return this.TransportSystemInitDone = !1;
        this.uxm.clear();
        this.tNf.clear();
        this.cxm.clear();
        this.dxm.clear();
        this.qMf.clear(), !0
    }
    GetAllVehicleTeam()
    {

        return this.lxm
    }
    GetVehicleTeam(e)
    {

        return this.lxm.get(e)
    }
    AddVehicleTeam(e, t)
    {

        this.lxm.set(e, t)
    }
    RemoveTeamMember(e)
    {

        var t = this.GetVehicleTeamMember(e);
        return !!t && (this.GetVehicleTeam(t.TeamId)?.RemoveVehicleMember(e), t.Destroy(), !0)
    }
    GetVehicleTeamMember(e)
    {

        return this._xm.get(e)
    }
    OnAddVehicleTeamMember(e, t)
    {

        this._xm.get(e) ? Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStream]VehicleStreamModel.OnAddVehicleTeamMember:同一个载具重复添加", ["vehicleCreatureDataId", e]) : this._xm.set(e, t)
    }
    OnRemoveVehicleTeamMember(e)
    {

        this._xm.delete(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "[VehicleStream]载具移除", ["vehicleCreatureDataId", e])
    }
    AddIntersection(t, r)
    {

        if (this.uxm.get(t)) return !1;
        var i = [];
        for (let e = 0; e < r.Num(); e++)
        {

            var a = r.Get(e);
            this.tNf.set(a, t), i.push(a)
        }
        return this.uxm.set(t, i), !0
    }
    RecordCrossingRoadways(e, t)
    {

        if (this.cxm.get(e)) return !1;
        var r = [];
        for (let e = 0; e < t.Num(); e++)
        {

            var i = t.Get(e);
            r.push(i)
        }
        return this.cxm.set(e, r), !0
    }
    GetRelativePosition(e, t)
    {

        if (!(e <= 0))
        {

            var r = VehicleTeamById_1.configVehicleTeamById.GetConfig(e);
            if (r) return Vector_1.Vector.Create(r?.PositionList[t]);
            Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStream]VehicleStreamModel.GetRelativePosition:找不到车队配置", ["id", e])
        }
    }
    EnterRoadway(e, t)
    {

        let r = this.dxm.get(e);
        r || (r = new Set; this.dxm.set(e, r)), r.add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("VehicleStream", 18, "EnterRoadway", ["CreatureDataId", t], ["roadwayId", e])
    }
    ExitRoadway(e, t)
    {

        var r = this.dxm.get(e);
        r && 0 !== r.size && (r.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("VehicleStream", 18, "ExitRoadway", ["CreatureDataId", t], ["roadwayId", e])
    }
    GetAllVehicleInRoadway(e)
    {

        return this.dxm.get(e)
    }
    CheckIntersectionRoadwayOccupied(e)
    {

        if (this.EnableInteractionSinglePass && this.dxm.get(e)?.size) return !0;
        var t = this.GetIntersectionId(e);
        t = this.uxm.get(t);
        if (t)
            for (const r of t)
                if (r !== e && this.dxm.get(r)?.size) return !0;
        return !1
    }
    AddWaitTransportInitVehicle(e, t)
    {

        this.qMf.set(e, t)
    }
    GetWaitTransportInitVehicles()
    {

        return this.qMf
    }
    GetIntersectionId(e)
    {

        return this.tNf.get(e) ?? 0
    }
}
exports.VehicleStreamModel = VehicleStreamModel;
//# sourceMappingURL=VehicleStreamModel.js.map
