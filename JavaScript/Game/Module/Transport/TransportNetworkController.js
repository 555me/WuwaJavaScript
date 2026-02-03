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
        return UE.KuroRenderingRuntimeBPPluginBPLibrary.GetSubsystem(GlobalData_1.GlobalData.World, UE.KuroTransportNetworkSubsystem.StaticClass())
    }
    static OnInit() {
        return Net_1.Net.Register(27271, TransportNetworkController.nhm), Net_1.Net.Register(21292, TransportNetworkController.shm), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InitStaticEntity, this.bYf), !0
    }
    static OnClear() {
        return Net_1.Net.UnRegister(27271), Net_1.Net.UnRegister(21292), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InitStaticEntity, this.bYf), !0
    }
    static OnLeaveLevel() {
        return TransportNetworkController.GetTransportSystem().CleanUpTransportNetwork(), !(this.IsLoadRoadway = !1)
    }
    static SetKuroRoadwayEnable(r, e) {
        if (!(r.length <= 0)) {
            var t = TransportNetworkController.GetTransportSystem(),
                o = [],
                a = UE.NewArray(UE.BuiltinInt);
            for (const n of r) a.Add(n), t.GetRoadWay(n) || o.push(n);
            0 < o.length && TransportNetworkController.CreateKuroRoadwayData(t, o), t.SetRoadwayEnable(a, e)
        }
    }
    static CreateKuroRoadwayData(r, e) {
        for (const a of e) {
            var t = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(a);
            if (!t) return void(Log_1.Log.CheckError() && Log_1.Log.Error("Level", 61, "[AddKuroRoadwayEntityData] 找不到pdDataId对应的数据", ["pbDataId", a]));
            var o = (0, puerts_1.$ref)(void 0),
                t = TransportNetworkController.PackRoadWayCreateParamByEntity(t);
            t && ((0, puerts_1.$set)(o, t), o) && r.AddRoadwayData(o)
        }
    }
    static PackRoadWayCreateParamByEntity(e) {
        var t = Vector_1.Vector.Create(e.Transform?.Pos?.X ?? 0, e.Transform?.Pos?.Y ?? 0, e.Transform?.Pos?.Z ?? 0),
            o = Rotator_1.Rotator.Create(e.Transform?.Rot?.Y ?? 0, e.Transform?.Rot?.Z ?? 0, e.Transform?.Rot?.X ?? 0),
            a = (0, IComponent_1.getComponent)(e.ComponentsData, "SplineComponent"),
            n = (0, IComponent_1.getComponent)(e.ComponentsData, "BaseInfoComponent")?.PackId;
        if (a && void 0 !== n) {
            a = a.Option;
            let r = !1;
            for (const i of this.EntityLevelIds)
                if (n === i) {
                    r = !0;
                    break
                } if (r) {
                var s = UE.NewArray(UE.Vector);
                let r = 0;
                a.PavedWayConfig && (r = a.PavedWayConfig.AutoSprint ? 2 : 1);
                var l = GameSplineUtils_1.GameSplineUtils.CreateCommonPoints(a.Points);
                return t ? new UE.RoadwayCreateParam(t.ToUeVectorOld(), o.ToUeRotator(), l, e.Id, a.Width, !!a.NoEntry, a.Opposite ?? 0, a.Last?.[0] ?? 0, a.Next?.[0] ?? 0, r, s) : void 0
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 61, "[AddKuroRoadwayEntityData] 找不到pdDataId对应的ComponentsData找不到SplineComponent", ["pbDataId", e.Id], ["pbDataId", n])
    }
    static FindPath(e, t, o = !1, a = !1, n = !1) {
        var s = TransportNetworkController.GetTransportSystem();
        if (s) {
            var l = (0, puerts_1.$ref)(void 0),
                i = (0, puerts_1.$ref)(void 0),
                _ = (0, puerts_1.$ref)(void 0);
            let r = void 0;
            o ? r = s.D_FindPathForAutopilotRoute(e.ToUeVector(), t.ToUeVector(), l, i, _, n) : s.D_FindPath(e.ToUeVector(), t.ToUeVector(), l, i, _, n);
            o = (0, puerts_1.$unref)(l), s = (0, puerts_1.$unref)(i), e = {
                RoadStartPoint: o,
                RoadEndPoint: s,
                Roadways: (0, puerts_1.$unref)(_),
                AutopilotRoute: void 0,
                RouteLength: r
            };
            return a && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TransportFindPath, e), n && (0, t = new UE.LinearColor(1, 0, 0, 0), l = Vector_1.Vector.Create(o), i = Vector_1.Vector.Create(s), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, l.ToUeVector(), 30, 30, t, 30), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, i.ToUeVector(), 30, 30, t, 30)), e
        }
    }
    static GetAssembleAutopilotRoute(r, e = !0, t = !1) {
        var o = UE.NewArray(UE.BuiltinInt);
        for (const a of r) o.Add(a);
        return TransportNetworkController.GetTransportSystem().GetAssembleAutopilotRoute(o, e, t, 60)
    }
    static TestAddData(r) {
        var e = TransportNetworkController.GetTransportSystem(),
            t = [];
        for (let r = 36000034; r <= 36000048; r++) t.push(r);
        for (let r = 36000002; r <= 36000031; r++) t.push(r);
        TransportNetworkController.CreateKuroRoadwayData(e, t)
    }
    static DebugDrawRoadWay(r) {
        var e = TransportNetworkController.GetTransportSystem();
        if (e)
            for (const o of r) {
                var t = e.GetRoadWay(o);
                t && t.DebugDraw(new UE.LinearColor(67, 255, 20, 1), 30, 0)
            }
    }
    static DebugDrawRoadwaysAtSameIntersection(r) {
        var e = TransportNetworkController.GetTransportSystem();
        if (e) {
            var t = (0, puerts_1.$ref)(void 0);
            if (e.GetRoadwaysAtSameIntersection(r, t)) {
                var o = (0, puerts_1.$unref)(t),
                    a = [];
                for (let r = 0; r < o.Num(); r++) a.push(o.Get(r));
                TransportNetworkController.DebugDrawRoadWay(a)
            }
        }
    }
    static DebugDrawCrossingRoads(r) {
        var e = TransportNetworkController.GetTransportSystem();
        if (e) {
            var t = (0, puerts_1.$ref)(void 0);
            if (e.GetCrossingRoads(r, t)) {
                var o = (0, puerts_1.$unref)(t),
                    a = [];
                for (let r = 0; r < o.Num(); r++) a.push(o.Get(r));
                TransportNetworkController.DebugDrawRoadWay(a)
            }
        }
    }
}
exports.TransportNetworkController = TransportNetworkController, (_a = TransportNetworkController).IsLoadRoadway = !1, TransportNetworkController.RoadwayEnableCache = [], TransportNetworkController.EntityLevelIds = [], TransportNetworkController.bYf = r => {
    var r = InstanceDungeonById_1.configInstanceDungeonById.GetConfig(r.d5n);
    r && r.MapConfigId && (_a.EntityLevelIds = r.EntityLevelIds, 1 <= (r = (0, TransportDefine_1.getRoadZoneData)(r.MapConfigId)).length) && TransportNetworkController.SetKuroRoadwayEnable(r, !1), _a.IsLoadRoadway = !0, 0 < _a.RoadwayEnableCache.length && (TransportNetworkController.SetKuroRoadwayEnable(_a.RoadwayEnableCache, !0), _a.RoadwayEnableCache = [], EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TransportSystemInitDone))
}, TransportNetworkController.shm = r => {
    !_a.IsLoadRoadway && 0 < r.Hnm.length ? _a.RoadwayEnableCache = r.Hnm : (TransportNetworkController.SetKuroRoadwayEnable(r.Hnm, !0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TransportSystemInitDone))
}, TransportNetworkController.nhm = r => {
    TransportNetworkController.SetKuroRoadwayEnable(r.Hnm, r.yIs)
};
//# sourceMappingURL=TransportNetworkController.js.map