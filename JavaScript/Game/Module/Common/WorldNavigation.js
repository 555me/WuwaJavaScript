"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldNavigation = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../Core/Define/Net/Protocol"),
    Net_1 = require("../../../Core/Net/Net"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    DEBUG_SPHERE_DEFAULT_RADIUS = 30,
    DEBUG_SPHERE_DEFAULT_SEGMENTS = 30,
    DEBUG_SPHERE_DEFAULT_DURATION = 180;
class WorldNavigation {
    static SetEnableDebug(o) {
        WorldNavigation.EnableDebug = o
    }
    static FindPath(e) {
        var o = Protocol_1.Aki.Protocol.JU1.create();
        o.R71 = {
            X: e.SourcePosition.X,
            Y: e.SourcePosition.Y,
            Z: e.SourcePosition.Z
        }, o.L71 = {
            X: e.DestPosition.X,
            Y: e.DestPosition.Y,
            Z: e.DestPosition.Z
        }, o.w7n = e.MapId, Net_1.Net.Call(27173, o, o => {
            var a = o?.Q4n === Protocol_1.Aki.Protocol.Q4n.KRs;
            a && WorldNavigation.OQ1(o, e), e.Callback && e.Callback(a)
        })
    }
    static qQ1(a, e, o, t) {
        let i = void 0;
        o = {
            Points: i = t >= e.length - 1 ? e.slice(o) : e.slice(o, t),
            Navigation: !0,
            ReturnFalseWhenNavigationFailed: !0,
            IsFly: !1,
            DebugMode: !0,
            Loop: !1,
            Callback: o => {
                t >= e.length ? WorldNavigation.GQ1(a) : WorldNavigation.qQ1(a, e, t, t + 3)
            }
        };
        a.MoveComponent?.MoveAlongPath(o)
    }
    static GQ1(o) {
        var a;
        !o.DistanceThreshold || !o.TryFindPathTimes || o.TryFindPathTimes <= 0 || (o.TryFindPathTimes--, (a = o
            .MoveComponent?.ActorComp?.ActorLocation) && UE.VectorDouble.Dist(a, o.DestPosition
        .ToUeVector()) > o.DistanceThreshold && (o.SourcePosition = Vector_1.Vector.Create(a.X, a.Y, a.Z),
            WorldNavigation.FindPath(o)))
    }
    static TestFindPath(o, a) {
        var e, t;
        WorldNavigation.EnableDebug && (e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity
            ?.GetComponent(50), t = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity
                ?.GetComponent(3))
            ?.ActorLocation) && (t = {
            SourcePosition: Vector_1.Vector.Create(t.X, t.Y, t.Z),
            DestPosition: o,
            MapId: ModelManager_1.ModelManager.WorldMapModel.CurrentWorldMapConfigId,
            MoveComponent: e,
            DistanceThreshold: 2e3,
            TryFindPathTimes: 5,
            Callback: a
        }, WorldNavigation.FindPath(t))
    }
    static FQ1(o) {
        var a = DEBUG_SPHERE_DEFAULT_RADIUS,
            e = DEBUG_SPHERE_DEFAULT_DURATION,
            t = new UE.LinearColor(1, 0, 0, 0);
        for (const i of o) UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, i.ToUeVector(!0),
            a, DEBUG_SPHERE_DEFAULT_SEGMENTS, t, e)
    }
}(exports.WorldNavigation = WorldNavigation)
.EnableDebug = !1, WorldNavigation.OQ1 = (a, o) => {
    var e = [],
        t = [];
    if (a) {
        for (let o = 0; o < a.rS_.length; o++) {
            var i = a.rS_[o],
                i = Vector_1.Vector.Create(i.X, i.Y, i.Z),
                r = {
                    Index: o,
                    Position: i
                };
            e.push(r), t.push(i)
        }
        WorldNavigation.FQ1(t), WorldNavigation.qQ1(o, e, 0, 3)
    }
};
//# sourceMappingURL=WorldNavigation.js.map
