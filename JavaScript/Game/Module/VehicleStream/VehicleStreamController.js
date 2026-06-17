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
            super.OnRegisterNetEvent(), Net_1.Net.Register(20251, VehicleStreamController.nxm)
        }
        static OnUnRegisterNetEvent() {
            Net_1.Net.UnRegister(20251), super.OnUnRegisterNetEvent()
        }
        static OnAddEvents() {
            super.OnAddEvents(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TransportSystemInitDone,
                VehicleStreamController.kMf)
        }
        static OnRemoveEvents() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TransportSystemInitDone,
                VehicleStreamController.kMf), super.OnRemoveEvents()
        }
        static sxm(e, t) {
            var r = e.Entity.GetComponent(1),
                o = e.Entity.GetComponent(353);
            VehicleStreamController.RegisterVehicleAndLaunch(e.CreatureDataId, e.PbDataId, t.dAm, t.mAm, t.fom, t
                .gom, r.ActorLocationProxy, r.ActorRotationProxy, o.GetConfig()
                .BasicConfig, "RoadNetworkEntityStartNavNotifyImp Enable")
        }
        static UnRegisterVehicleTeamMember(e) {
            return ModelManager_1.ModelManager.VehicleStreamModel.RemoveTeamMember(e)
        }
        static RegisterVehicleAndLaunch(e, t, r, o, a, i, n, l, c, m) {
            var s = ModelManager_1.ModelManager.CreatureModel.GetEntity(e);
            return s?.Valid ? !!VehicleStreamController.RegisterVehicleTeamMember(e, t, r, o, a, i, n, l, c) && !!(
                    t = s.Entity.GetComponent(353))
                ?.LaunchVehicle() && (t.GetMoveSyncComponent()
                    ?.SetEnableMovementSync(!0, m), !0) : (Log_1.Log.CheckError() && Log_1.Log.Error(
                    "VehicleStream", 18, "无法获取对应实体", ["creatureDataId", e], ["enableMoveSyncReason", m]), !1)
        }
        static RegisterVehicleTeamMember(e, t, r, o, a, i, n, l, c) {
            var m = ModelManager_1.ModelManager.VehicleStreamModel;
            return m.TransportSystemInitDone ? VehicleStreamController.axm(e, t, r, o, a, i, n, l, c) : (m
                .AddWaitTransportInitVehicle(e, {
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
        static axm(e, t, r, o, a, i, n, l, c) {
            var m = ModelManager_1.ModelManager.VehicleStreamModel;
            let s = m.GetVehicleTeam(0);
            s || (s = new VehicleTeam_1.VehicleTeam(0), m.AddVehicleTeam(0, s));
            var _, S = s.GetVehicleMember(e);
            return S ? (Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18,
                "[VehicleStream]VehicleStreamController.RegisterVehicleTeamMember:载具实体在车队中已存在", [
                    "CreatureDataId", e
                ]), !1) : (o = VehicleStreamController.hxm(r, o), _ = VehicleStreamController.hxm(a, i), !(!o ||
                !_ || ((m = ControllerHolder_1.ControllerHolder.TransportController.FindPath(o, _, !1, !0, m
                    .EnableDebug)) && m.Roadways.Num() ? ((S = new VehicleTeamMember_1
                        .VehicleTeamMember(s.TeamId, 0, e, t, n, l, _, a, i, c, m))
                    .Init(), s.AddVehicleMember(e, S), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                        "VehicleStream", 18, "载具初始化成功", ["vehicleCreatureDataId", e]), 0) : (Log_1.Log
                    .CheckError() && Log_1.Log.Error("VehicleStream", 18,
                        "[VehicleStream]VehicleStreamController.RegisterVehicleTeamMember:查找路径失败", [
                            "CreatureDataId", e
                        ], ["startRoadId", r], ["destRoadId", a], ["startLocation", o], [
                            "destinationLocation", _
                        ]), 1))))
        }
        static LaunchVehicle(e, t) {
            e = ModelManager_1.ModelManager.VehicleStreamModel.GetVehicleTeamMember(e);
            return !!e && (e.Launch(t), !0)
        }
        static hxm(e, t) {
            var r = ModelManager_1.ModelManager.CreatureModel?.GetCompleteEntityData(e);
            if (r) {
                var o = (0, IComponent_1.getComponent)(r.ComponentsData, "SplineComponent");
                if (o) {
                    var a, i, o = o.Option;
                    if (o.Type !== IComponent_1.ESplineType.Way) Log_1.Log.CheckError() && Log_1.Log.Error(
                        "VehicleStream", 18,
                        "[VehicleStream]VehicleStreamController.GetSplinePointWorldLocation:SplineComp配置类型不是Way",
                        ["SplineId", e]);
                    else {
                        if (!(o.Points.length <= t)) return a = ModelManager_1.ModelManager.VehicleStreamModel, i =
                            r.Transform.Pos, a.SplineLocation.Set(i.X ?? 0, i.Y ?? 0, i.Z ?? 0), i = r.Transform
                            .Rot, a.SplineRotation.Set(i?.Y ?? 0, i?.Z ?? 0, i?.X ?? 0), a.SplineRotation
                            .Quaternion()
                            .RotateVector(Vector_1.Vector.ForwardVectorProxy, a.BasisForwardVector), a
                            .BasisForwardVector.Normalize(), Vector_1.Vector.UpVectorProxy.CrossProduct(a
                                .BasisForwardVector, a.BasisRightVector), a.BasisRightVector.Normalize(), a
                            .BasisForwardVector.CrossProduct(a.BasisRightVector, a.BasisUpVector), a
                            .BasisUpVector.Normalize(), r = Vector_1.Vector.Create(), i = o.Points[t].Position,
                            r.AdditionEqual(a.SplineLocation), a.CacheVector.DeepCopy(a.BasisForwardVector), a
                            .CacheVector.MultiplyEqual(i.X ?? 0), r.AdditionEqual(a.CacheVector), a.CacheVector
                            .DeepCopy(a.BasisRightVector), a.CacheVector.MultiplyEqual(i.Y ?? 0), r
                            .AdditionEqual(a.CacheVector), a.CacheVector.DeepCopy(a.BasisUpVector), a
                            .CacheVector.MultiplyEqual(i.Z ?? 0), r.AdditionEqual(a.CacheVector), r;
                        Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18,
                            "[VehicleStream]VehicleStreamController.GetSplinePointWorldLocation:splineData配置与服务端对不上",
                            ["SplineId", e])
                    }
                } else Log_1.Log.CheckWarn() && Log_1.Log.Warn("VehicleStream", 18,
                    "[VehicleStream]VehicleStreamController.GetSplinePointWorldLocation:无法找到SplineComponent配置",
                    ["SplineId", e])
            } else Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18,
                "[VehicleStream]VehicleStreamController.GetSplinePointWorldLocation:无法找到Spline EntityData", [
                    "SplineId", e
                ])
        }
        static RequestNetworkEntityUpdateCurRoadPush(e, t, r) {
            var o = Protocol_1.Aki.Protocol.lPm.create();
            o.F4n = e, o.dPm = t, o.mPm = r, Net_1.Net.Send(18034, o)
        }
    }(exports.VehicleStreamController = VehicleStreamController)
    .kMf = () => {
        var e, t, r = ModelManager_1.ModelManager.VehicleStreamModel,
            r = (r.TransportSystemInitDone = !0, r.GetWaitTransportInitVehicles());
        for ([e, t] of r) VehicleStreamController.RegisterVehicleAndLaunch(e, t.VehiclePbDataId, t.StartRoadId, t
            .StartRoadIndex, t.DestRoadId, t.DestIndex, t.ActorLocation, t.ActorRotator, t.BaseConfig,
            "OnTransportSystemInitDone");
        r.clear()
    }, VehicleStreamController.nxm = t => {
        if (t) {
            const r = MathUtils_1.MathUtils.LongToNumber(t.F4n);
            WaitEntityTask_1.WaitEntityTask.Create("RoadNetworkEntityStartNavNotify", r, e => {
                e ? (e = ModelManager_1.ModelManager.CreatureModel.GetEntity(r))
                    ?.Valid ? VehicleStreamController.sxm(e, t) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "VehicleStream", 18,
                        "[VehicleStreamController.OnRoadNetworkEntityStartNavNotify]无法获取对应实体", [
                            "creatureDataId", r
                        ], ["F4n", t.F4n]) : Log_1.Log.CheckError() && Log_1.Log.Error("VehicleStream", 18,
                        "[VehicleStreamController.OnRoadNetworkEntityStartNavNotify]实体等待出错", ["creatureDataId",
                            r
                        ], ["F4n", t.F4n])
            }, VehicleStreamDefine_1.WAIT_ENTITY_TIMEOUT, !0, !0)
        }
    };
//# sourceMappingURL=VehicleStreamController.js.map
