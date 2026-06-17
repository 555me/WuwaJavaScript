"use strict";
var _a;
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TransportNetworkController = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    InstanceDungeonById_1 = require("../../../Core/Define/ConfigQuery/InstanceDungeonById"),
    ControllerBase_1 = require("../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../Core/Net/Net"),
    Rotator_1 = require("../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    IComponent_1 = require("../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    GameSplineUtils_1 = require("../../LevelGamePlay/Common/GameSplineUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    TransportDefine_1 = require("./TransportDefine");
class TransportNetworkController extends ControllerBase_1.ControllerBase {
    static GetTransportSystem() {
        return UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE
            .KuroTransportNetworkSubsystem.StaticClass())
    }
    static OnInit() {
        return Net_1.Net.Register(16842, TransportNetworkController.nhm), Net_1.Net.Register(21755,
            TransportNetworkController.shm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .InitStaticEntity, this.hMC), !0
    }
    static OnClear() {
        return Net_1.Net.UnRegister(16842), Net_1.Net.UnRegister(21755), EventSystem_1.EventSystem.Remove(
            EventDefine_1.EEventName.InitStaticEntity, this.hMC), !0
    }
    static OnLeaveLevel() {
        return TransportNetworkController.GetTransportSystem()
            .CleanUpTransportNetwork(), this.lMC = !1, !(this._MC = !1)
    }
    static SetKuroRoadwayEnable(r, t) {
        if (!(r.length <= 0)) {
            var e = TransportNetworkController.GetTransportSystem(),
                o = [],
                a = UE.NewArray(UE.BuiltinInt);
            for (const n of r) a.Add(n), e.GetRoadWay(n) || o.push(n);
            0 < o.length && TransportNetworkController.CreateKuroRoadwayData(e, o), e.SetRoadwayEnable(a, t)
        }
    }
    static CreateKuroRoadwayData(r, t) {
        for (const a of t) {
            var e = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(a);
            if (!e) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Level", 61,
                "[AddKuroRoadwayEntityData] 找不到pdDataId对应的数据", ["pbDataId", a]));
            var o = (0, puerts_1.$ref)(void 0),
                e = TransportNetworkController.PackRoadWayCreateParamByEntity(e);
            e && ((0, puerts_1.$set)(o, e), o) && r.AddRoadwayData(o)
        }
    }
    static PackRoadWayCreateParamByEntity(t) {
        var e = Vector_1.Vector.Create(t.Transform?.Pos?.X ?? 0, t.Transform?.Pos?.Y ?? 0, t.Transform?.Pos
                ?.Z ?? 0),
            o = Rotator_1.Rotator.Create(t.Transform?.Rot?.Y ?? 0, t.Transform?.Rot?.Z ?? 0, t.Transform?.Rot
                ?.X ?? 0),
            a = (0, IComponent_1.getComponent)(t.ComponentsData, "SplineComponent"),
            n = (0, IComponent_1.getComponent)(t.ComponentsData, "BaseInfoComponent")
            ?.PackId;
        if (a && void 0 !== n) {
            a = a.Option;
            let r = !1;
            for (const i of this.uMC)
                if (n === i) {
                    r = !0;
                    break
                } if (r) {
                var s = UE.NewArray(UE.Vector);
                let r = 0;
                a.PavedWayConfig && (r = a.PavedWayConfig.AutoSprint ? 2 : 1);
                var l = GameSplineUtils_1.GameSplineUtils.CreateCommonPoints(a.Points);
                return e ? new UE.RoadwayCreateParam(e.ToUeVectorOld(), o.ToUeRotator(), l, t.Id, a.Width, !!a
                    .NoEntry, a.Opposite ?? 0, a.Last?.[0] ?? 0, a.Next?.[0] ?? 0, r, s) : void 0
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 61,
            "[AddKuroRoadwayEntityData] 找不到pdDataId对应的ComponentsData找不到SplineComponent", ["pbDataId", t.Id],
            ["pbDataId", n])
    }
    static FindPath(t, e, o = !1, a = !1, n = !1) {
        var s = TransportNetworkController.GetTransportSystem();
        if (s) {
            var l = (0, puerts_1.$ref)(void 0),
                i = (0, puerts_1.$ref)(void 0),
                _ = (0, puerts_1.$ref)(void 0);
            let r = void 0;
            o ? r = s.D_FindPathForAutopilotRoute(t.ToUeVector(), e.ToUeVector(), l, i, _, n) : s.D_FindPath(t
                .ToUeVector(), e.ToUeVector(), l, i, _, n);
            o = (0, puerts_1.$unref)(l), s = (0, puerts_1.$unref)(i), t = {
                RoadStartPoint: o,
                RoadEndPoint: s,
                Roadways: (0, puerts_1.$unref)(_),
                AutopilotRoute: void 0,
                RouteLength: r
            };
            return a && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TransportFindPath, t), n && (0,
                e = new UE.LinearColor(1, 0, 0, 0), l = Vector_1.Vector.Create(o), i = Vector_1.Vector
                .Create(s), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, l
                    .ToUeVector(), 30, 30, e, 30), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1
                    .GlobalData.World, i.ToUeVector(), 30, 30, e, 30)), t
        }
    }
    static GetAssembleAutopilotRoute(r, t = !0, e = !1) {
        var o = UE.NewArray(UE.BuiltinInt);
        for (const a of r) o.Add(a);
        return TransportNetworkController.GetTransportSystem()
            .GetAssembleAutopilotRoute(o, t, e, 60)
    }
    static TestAddData(r) {
        var t = TransportNetworkController.GetTransportSystem(),
            e = [];
        for (let r = 36000034; r <= 36000048; r++) e.push(r);
        for (let r = 36000002; r <= 36000031; r++) e.push(r);
        TransportNetworkController.CreateKuroRoadwayData(t, e)
    }
    static DebugDrawRoadWay(r) {
        var t = TransportNetworkController.GetTransportSystem();
        if (t)
            for (const o of r) {
                var e = t.GetRoadWay(o);
                e && e.DebugDraw(new UE.LinearColor(67, 255, 20, 1), 30, 0)
            }
    }
    static DebugDrawRoadwaysAtSameIntersection(r) {
        var t = TransportNetworkController.GetTransportSystem();
        if (t) {
            var e = (0, puerts_1.$ref)(void 0);
            if (t.GetRoadwaysAtSameIntersection(r, e)) {
                var o = (0, puerts_1.$unref)(e),
                    a = [];
                for (let r = 0; r < o.Num(); r++) a.push(o.Get(r));
                TransportNetworkController.DebugDrawRoadWay(a)
            }
        }
    }
    static DebugDrawCrossingRoads(r) {
        var t = TransportNetworkController.GetTransportSystem();
        if (t) {
            var e = (0, puerts_1.$ref)(void 0);
            if (t.GetCrossingRoads(r, e)) {
                var o = (0, puerts_1.$unref)(e),
                    a = [];
                for (let r = 0; r < o.Num(); r++) a.push(o.Get(r));
                TransportNetworkController.DebugDrawRoadWay(a)
            }
        }
    }
}
exports.TransportNetworkController = TransportNetworkController, (_a = TransportNetworkController)
    .lMC = !1, TransportNetworkController._MC = !1, TransportNetworkController.cMC = [], TransportNetworkController
    .uMC = [], TransportNetworkController.hMC = r => {
        _a._MC = !0, _a.RYf(r.d5n)
    }, TransportNetworkController.RYf = r => {
        _a._MC && !_a.lMC && 0 !== _a.cMC.length && ((r = InstanceDungeonById_1.configInstanceDungeonById.GetConfig(
            r)) && r.MapConfigId && (_a.uMC = r.EntityLevelIds, 1 <= (r = (0, TransportDefine_1.getRoadZoneData)(r
                    .MapConfigId))
                .length) && TransportNetworkController.SetKuroRoadwayEnable(r, !1), _a.lMC = !0,
            TransportNetworkController.SetKuroRoadwayEnable(_a.cMC, !0), _a.cMC = [], EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.TransportSystemInitDone))
    }, TransportNetworkController.shm = r => {
        _a.lMC ? TransportNetworkController.SetKuroRoadwayEnable(r.Hnm, !0) : (_a.cMC = r.Hnm, _a.RYf(r.d5n))
    }, TransportNetworkController.nhm = r => {
        TransportNetworkController.SetKuroRoadwayEnable(r.Hnm, r.yIs)
    };
//# sourceMappingURL=TransportNetworkController.js.map
