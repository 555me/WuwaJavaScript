"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotUtil = void 0;
const UE = require("ue"),
    Stats_1 = require("../../../Core/Common/Stats"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    Vector2D_1 = require("../../../Core/Utils/Math/Vector2D"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    MapUtil_1 = require("../Map/MapUtil");
class AutoPilotUtil {
    static GenerateAllSplinePoints(i, e, o, r, a) {
        e.Empty();
        let s = 0;
        var l = i.length;
        for (let t = 0; t < l; t++) {
            var n = i[t],
                h = n.RoadSpline;
            h && (s += this.J8m(h, t, l, e, o, r, a?.get(n.Id)))
        }
        return s
    }
    static GenerateSingleSplinePoints(t, i) {
        i.Empty(), this.GenerateSplinePoints(t, 0, t.GetSplineLength(), i, !0, !0)
    }
    static J8m(t, i, e, o, r, a, s) {
        this.V_g.Start();
        var l = t.GetSplineLength();
        let n = 0,
            h = l,
            c = 0,
            u = !1,
            _ = !1;
        return 1 === e && r && a ? (n = this.GetDistanceAlongSplineAtWorldLocation(t, r), h = this
                .GetDistanceAlongSplineAtWorldLocation(t, a), c = h - n, u = !0, _ = !0) : 0 === i && r ? (n = this
                .GetDistanceAlongSplineAtWorldLocation(t, r), c = l - n, u = !0) : i === e - 1 && a ? (h = this
                .GetDistanceAlongSplineAtWorldLocation(t, a), c = h, _ = !0) : c = l, this.V_g.Stop(), this
            .GenerateSplinePoints(t, n, h, o, u, _, s), c
    }
    static GetDistanceAlongSplineAtWorldLocation(t, i) {
        this._gg.Start();
        i = t.D_FindInputKeyClosestToWorldLocation(i.ToUeVector(!0)), t = t.GetDistanceAlongSplineAtSplineInputKey(
            i);
        return this._gg.Stop(), t
    }
    static GenerateSplinePoints(i, e, t, o, r, a, s) {
        var l = t - e,
            n = ModelManager_1.ModelManager.AutoPilotModel.HighLightSampleDist;
        if (!(l < n)) {
            this.G_g.Start(), r && (o.Add(this.d0n(e, i)), s?.push(e));
            var h = Math.floor(l / n);
            for (let t = 1; t <= h; t++) {
                var c = e + t * n;
                o.Add(this.d0n(c, i)), s?.push(c)
            }
            a && (o.Add(this.d0n(t, i)), s?.push(t)), this.G_g.Stop()
        }
    }
    static d0n(t, i) {
        i = i.D_GetLocationAtDistanceAlongSpline(t, 1), this.CTn.Set(i.X, i.Y), MapUtil_1.MapUtil
            .WorldPosition2UiPosition2D(this.CTn, this.Q8m), t = this.Q8m.ToUeVector2D(!0);
        return t
    }
    static ProcessSplinePointsForAutoPilotRoute(t, i, o, r) {
        if (r.has(t.Id)) {
            this.ugg.Start();
            var a, s, l = this.GetDistanceAlongSplineAtWorldLocation(t.RoadSpline, o);
            let e = 0;
            this.gz.length = 0;
            for ([a, s] of r) {
                if (a === t.Id) {
                    let i = 0;
                    for (let t = 0; t < s.length; t++)
                        if (l - s[t] >= ModelManager_1.ModelManager.AutoPilotModel.HighLightSampleDist) {
                            i = t + 1;
                            break
                        } 0 < i && (s.splice(0, i), e += i);
                    break
                }
                e += s.length, this.gz.push(a)
            }
            for (let t = 0; t < e; t++) 0 < i.Num() && i.RemoveAt(0);
            for (const n of this.gz) r.delete(n);
            this.ugg.Stop()
        }
    }
    static CheckReachEnd(t, i, e, o = 1e3) {
        this.N_g.Start();
        i = this.GetDistanceAlongSplineAtWorldLocation(t, i), t = this.GetDistanceAlongSplineAtWorldLocation(t, e) -
            i;
        return this.N_g.Stop(), t < o
    }
    static IsNearRoadWay(t, i) {
        if (!t.RoadSpline) return !1;
        this.F_g.Start();
        var e = t.RoadSpline.D_FindInputKeyClosestToWorldLocation(i.ToUeVector(!0)),
            e = t.RoadSpline.D_GetLocationAtSplineInputKey(e, 1),
            o = (ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode && (0, o = new UE.LinearColor(1, 0, 0, 0),
                    UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, e, 30, 30, o, 30)), this
                .Wye.FromUeVector(e), Vector_1.Vector.DistSquared(i, this.Wye)),
            e = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotRoadWayWidthOffset,
            i = t.Width / 2 + e,
            t = i * i;
        return this.F_g.Stop(), o <= t
    }
}(exports.AutoPilotUtil = AutoPilotUtil)
.CTn = Vector2D_1.Vector2D.Create(), AutoPilotUtil.Q8m = Vector2D_1.Vector2D.Create(), AutoPilotUtil.gz = [],
    AutoPilotUtil.Wye = Vector_1.Vector.Create(), AutoPilotUtil.G_g = Stats_1.Stat.Create("GenerateSplinePoints"),
    AutoPilotUtil.F_g = Stats_1.Stat.Create("IsNearRoadWay"), AutoPilotUtil.V_g = Stats_1.Stat.Create(
        "ProcessRoadwaySpline"), AutoPilotUtil.N_g = Stats_1.Stat.Create("CheckReachEnd"), AutoPilotUtil.ugg = Stats_1
    .Stat.Create("ProcessSplinePointsForAutoPilotRoute"), AutoPilotUtil._gg = Stats_1.Stat.Create(
        "GetDistanceAlongSplineAtWorldLocation");
//# sourceMappingURL=AutoPilotUtil.js.map
