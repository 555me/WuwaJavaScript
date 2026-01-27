"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VehicleStreamController = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    WaitEntityTask_1 = require("../../World/Define/WaitEntityTask"),
    ControllerWithAssistantBase_1 = require("../GeneralLogicTree/ControllerAssistant/ControllerWithAssistantBase"),
    VehicleTeam_1 = require("./StateMachineContainer/VehicleTeam"),
    VehicleTeamMember_1 = require("./StateMachineContainer/VehicleTeamMember"),
    VehicleStreamDefine_1 = require("./VehicleStreamDefine");
class VehicleStreamController extends ControllerWithAssistantBase_1.ControllerWithAssistantBase {
    static OnRegisterNetEvent() {
        super.OnRegisterNetEvent(), Net_1.Net.Register(20251, VehicleStreamController.DUm)
    }
    static OnUnRegisterNetEvent() {
        Net_1.Net.UnRegister(20251), super.OnUnRegisterNetEvent()
    }
    static OnAddEvents() {
        super.OnAddEvents(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TransportSystemInitDone, VehicleStreamController.cvf)
    }
    static OnRemoveEvents() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TransportSystemInitDone, VehicleStreamController.cvf), super.OnRemoveEvents()
    }
    static UUm(e, t) {
        var r = e.Entity.GetComponent(1),
            o = e.Entity.GetComponent(338);
        VehicleStreamController.RegisterVehicleAndLaunch(e.CreatureDataId, e.PbDataId, t.bAm, t.RAm, t.fom, t.gom, r.ActorLocationProxy, r.ActorRotationProxy, o.GetConfig().BasicConfig, "RoadNetworkEntityStartNavNotifyImp Enable")
    }
    static UnRegisterVehicleTeamMember(e) {
        return ModelManager_1.ModelManager.VehicleStreamModel.RemoveTeamMember(e)
    }
    static RegisterVehicleAndLaunch(e, t, r, o, a, i, n, l, c, s) {
        var m = ModelManager_1.ModelManager.CreatureModel.GetEntity(e);
        return m?.Valid ? !!VehicleStreamController.RegisterVehicleTeamMember(e, t, r, o, a, i, n, l, c) && !!(t = m.Entity.GetComponent(338))?.LaunchVehicle() && (t.GetMoveSyncComponent()?.SetEnableMovementSync(!0, s), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "无法获取对应实体", ["creatureDataId", e], ["enableMoveSyncReason", s]), !1)
    }
    static RegisterVehicleTeamMember(e, t, r, o, a, i, n, l, c) {
        var s = ModelManager_1.ModelManager.VehicleStreamModel;
        return s.TransportSystemInitDone ? VehicleStreamController.xUm(e, t, r, o, a, i, n, l, c) : (s.AddWaitTransportInitVehicle(e, {
            VehiclePbDataId: t,
            StartRoadId: r,
            StartRoadIndex: o,
            DestRoadId: a,
            DestIndex: i,
            ActorLocation: n,
            ActorRotator: l,
            BaseConfig: c
        }), !1)
    }
    static xUm(e, t, r, o, a, i, n, l, c) {
        var s = ModelManager_1.ModelManager.VehicleStreamModel;
        let m = s.GetVehicleTeam(0);
        m || (m = new VehicleTeam_1.VehicleTeam(0), s.AddVehicleTeam(0, m));
        var _, S = m.GetVehicleMember(e);
        return S ? (Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStream]VehicleStreamController.RegisterVehicleTeamMember:载具实体在车队中已存在", ["CreatureDataId", e]), !1) : (o = VehicleStreamController.BUm(r, o), _ = VehicleStreamController.BUm(a, i), !(!o || !_ || ((s = ControllerHolder_1.ControllerHolder.TransportController.FindPath(o, _, !1, !0, s.EnableDebug)) && s.Roadways.Num() ? ((S = new VehicleTeamMember_1.VehicleTeamMember(m.TeamId, 0, e, t, n, l, _, a, i, c, s)).Init(), m.AddVehicleMember(e, S), 0) : (Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStream]VehicleStreamController.RegisterVehicleTeamMember:查找路径失败", ["CreatureDataId", e], ["startRoadId", r], ["destRoadId", a], ["startLocation", o], ["destinationLocation", _]), 1))))
    }
    static LaunchVehicle(e, t) {
        e = ModelManager_1.ModelManager.VehicleStreamModel.GetVehicleTeamMember(e);
        return !!e && (e.Launch(t), !0)
    }
    static BUm(e, t) {
        var r = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(e);
        if (r) {
            var o = (0, IComponent_1.getComponent)(r.ComponentsData, "SplineComponent");
            if (o) {
                var a, i, o = o.Option;
                if (o.Type !== IComponent_1.ESplineType.Way) Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStream]VehicleStreamController.GetSplinePointWorldLocation:SplineComp配置类型不是Way", ["SplineId", e]);
                else {
                    if (!(o.Points.length <= t)) return a = ModelManager_1.ModelManager.VehicleStreamModel, i = r.Transform.Pos, a.SplineLocation.Set(i.X ?? 0, i.Y ?? 0, i.Z ?? 0), i = r.Transform.Rot, a.SplineRotation.Set(i?.Y ?? 0, i?.Z ?? 0, i?.X ?? 0), a.SplineRotation.Quaternion().RotateVector(Vector_1.Vector.ForwardVectorProxy, a.BasisForwardVector), a.BasisForwardVector.Normalize(), Vector_1.Vector.UpVectorProxy.CrossProduct(a.BasisForwardVector, a.BasisRightVector), a.BasisRightVector.Normalize(), a.BasisForwardVector.CrossProduct(a.BasisRightVector, a.BasisUpVector), a.BasisUpVector.Normalize(), r = Vector_1.Vector.Create(), i = o.Points[t].Position, r.AdditionEqual(a.SplineLocation), a.CacheVector.DeepCopy(a.BasisForwardVector), a.CacheVector.MultiplyEqual(i.X ?? 0), r.AdditionEqual(a.CacheVector), a.CacheVector.DeepCopy(a.BasisRightVector), a.CacheVector.MultiplyEqual(i.Y ?? 0), r.AdditionEqual(a.CacheVector), a.CacheVector.DeepCopy(a.BasisUpVector), a.CacheVector.MultiplyEqual(i.Z ?? 0), r.AdditionEqual(a.CacheVector), r;
                    Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStream]VehicleStreamController.GetSplinePointWorldLocation:splineData配置与服务端对不上", ["SplineId", e])
                }
            } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("VehicleStream", 18, "[VehicleStream]VehicleStreamController.GetSplinePointWorldLocation:无法找到SplineComponent配置", ["SplineId", e])
        } else Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStream]VehicleStreamController.GetSplinePointWorldLocation:无法找到Spline EntityData", ["SplineId", e])
    }
    static RequestNetworkEntityUpdateCurRoadPush(e, t, r) {
        var o = Protocol_1.Aki.Protocol.xLm.create();
        o.F4n = e, o.OLm = t, o.GLm = r, Net_1.Net.Send(18034, o)
    }
}(exports.VehicleStreamController = VehicleStreamController).cvf = () => {
    var e, t, r = ModelManager_1.ModelManager.VehicleStreamModel,
        r = (r.TransportSystemInitDone = !0, r.GetWaitTransportInitVehicles());
    for ([e, t] of r) VehicleStreamController.RegisterVehicleAndLaunch(e, t.VehiclePbDataId, t.StartRoadId, t.StartRoadIndex, t.DestRoadId, t.DestIndex, t.ActorLocation, t.ActorRotator, t.BaseConfig, "OnTransportSystemInitDone");
    r.clear()
}, VehicleStreamController.DUm = t => {
    if (t) {
        const r = MathUtils_1.MathUtils.LongToNumber(t.F4n);
        WaitEntityTask_1.WaitEntityTask.Create("RoadNetworkEntityStartNavNotify", r, e => {
            e ? (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(r))?.Valid ? VehicleStreamController.UUm(e, t) : Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStreamController.OnRoadNetworkEntityStartNavNotify]无法获取对应实体", ["creatureDataId", r], ["F4n", t.F4n]) : Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18, "[VehicleStreamController.OnRoadNetworkEntityStartNavNotify]实体等待出错", ["creatureDataId", r], ["F4n", t.F4n])
        }, VehicleStreamDefine_1.WAIT_ENTITY_TIMEOUT, !0, !0)
    }
};
//# sourceMappingURL=VehicleStreamController.js.map