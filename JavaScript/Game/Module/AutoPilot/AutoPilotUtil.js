"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AutoPilotUtil = void 0;
const UE = require("ue");
Stats_1 = require("../../../Core/Common/Stats");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
MapUtil_1 = require("../Map/MapUtil");
class AutoPilotUtil
{
    static GenerateAllSplinePoints(e, o, i, r, a)
    {
        o.Empty();
        let l = 0;
        var s = e.length;
        for (let t = 0; t < s; t++)
        {
            var n = e[t];
            h = n.RoadSpline;
            h && (l += this.J8m(h, t, s, o, i, r, a?.get(n.Id)))
        }
        return l
    }
    static GenerateSingleSplinePoints(t, e)
    {
        e.Empty();
        this.GenerateSplinePoints(t, 0; t.GetSplineLength(), e, !0, !0)
    }
    static J8m(t, e, o, i, r, a, l)
    {
        this.V_g.Start();
        var s = t.GetSplineLength();
        let n = 0;
        h = s;
        c = 0;
        u = !1;
        _ = !1;
        return 1 === o && r && a ? (n = this.GetDistanceAlongSplineAtWorldLocation(t, r); h = this.GetDistanceAlongSplineAtWorldLocation(t, a); c = h - n; u = !0; _ = !0) : 0 === e && r ? (n = this.GetDistanceAlongSplineAtWorldLocation(t, r); c = s - n; u = !0) : e === o - 1 && a ? (h = this.GetDistanceAlongSplineAtWorldLocation(t, a); c = h; _ = !0) : c = s;
        this.V_g.Stop();
        this.GenerateSplinePoints(t, n, h, i, u, _, l), c
    }
    static GetDistanceAlongSplineAtWorldLocation(t, e)
    {
        this._gg.Start();
        e = t.D_FindInputKeyClosestToWorldLocation(e.ToUeVector(!0));
        t = t.GetDistanceAlongSplineAtSplineInputKey(e);
        return this._gg.Stop(), t
    }
    static GenerateSplinePoints(e, o, t, i, r, a, l)
    {
        var s = t - o;
        n = ModelManager_1.ModelManager.AutoPilotModel.HighLightSampleDist;
        if (!(s < n))
        {
            this.G_g.Start(), r && (i.Add(this.d0n(o, e)), l?.push(o));
            var h = Math.floor(s / n);
            for (let t = 1; t <= h; t++)
            {
                var c = o + t * n;
                i.Add(this.d0n(c, e)), l?.push(c)
            }
            a && (i.Add(this.d0n(t, e)), l?.push(t));
            this.G_g.Stop()
        }
    }
    static d0n(t, e)
    {
        e = e.D_GetLocationAtDistanceAlongSpline(t, 1);
        this.CTn.Set(e.X, e.Y), MapUtil_1.MapUtil.WorldPosition2UiPosition2D(this.CTn; this.Q8m);
        t = this.Q8m.ToUeVector2D(!0);
        return t
    }
    static ProcessSplinePointsForAutoPilotRoute(t, e, i, r)
    {
        if (r.has(t.Id))
        {
            this.ugg.Start();
            var a, l;
            s = this.GetDistanceAlongSplineAtWorldLocation(t.RoadSpline, i);
            let o = 0;
            this.gz.length = 0;
            for ([a, l] of r)
            {
                if (a === t.Id)
                {
                    let e = 0;
                    for (let t = 0; t < l.length; t++)
                        if (s - l[t] >= ModelManager_1.ModelManager.AutoPilotModel.HighLightSampleDist)
                        {
                            e = t + 1;
                            break
                        } 0 < e && (l.splice(0, e), o += e);
                    break
                }
                o += l.length;
                this.gz.push(a)
            }
            for (let t = 0; t < o; t++) 0 < e.Num() && e.RemoveAt(0);
            for (const n of this.gz) r.delete(n);
            this.ugg.Stop()
        }
    }
    static CheckReachEnd(t, e, o; i = 1e3)
    {
        this.N_g.Start();
        e = this.GetDistanceAlongSplineAtWorldLocation(t, e);
        t = this.GetDistanceAlongSplineAtWorldLocation(t, o) - e;
        return this.N_g.Stop(), t < i
    }
    static IsNearRoadWay(t, e)
    {
        if (!t.RoadSpline) return !1;
        this.F_g.Start();
        var o = t.RoadSpline.D_FindInputKeyClosestToWorldLocation(e.ToUeVector(!0));
        o = t.RoadSpline.D_GetLocationAtSplineInputKey(o, 1);
        i = (ModelManager_1.ModelManager.AutoPilotModel?.IsDebugMode && (0; i = new UE.LinearColor(1, 0, 0, 0), UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, o, 30, 30, i, 30)); this.Wye.FromUeVector(o), Vector_1.Vector.DistSquared(e; this.Wye));
        o = ModelManager_1.ModelManager.AutoPilotModel.AutoPilotRoadWayWidthOffset;
        e = t.Width / 2 + o;
        t = e * e;
        return this.F_g.Stop(), i <= t
    }
    static async TeleportToTarget(t, e, o)
    {
        var i = Rotator_1.Rotator.Create();
        r = ModelManager_1.ModelManager.AutoPilotModel.VehicleEntity.GetComponent(255).ActorRotationProxy;
        i.DeepCopy(o ?? r), await ControllerHolder_1.ControllerHolder.BlackScreenController.AddBlackScreenAsync("Start", t), await ControllerHolder_1.ControllerHolder.TeleportController.TeleportPlayerInVehicle(
        {
            ClientReason: t,
            TargetPosition: e,
            TargetRotation: i,
            TeleportMode: 1
        }), ControllerHolder_1.ControllerHolder.BlackScreenController.RemoveBlackScreen("Close", t)
    }
}(exports.AutoPilotUtil = AutoPilotUtil).CTn = Vector2D_1.Vector2D.Create();
AutoPilotUtil.Q8m = Vector2D_1.Vector2D.Create();
AutoPilotUtil.gz = [];
AutoPilotUtil.Wye = Vector_1.Vector.Create();
AutoPilotUtil.G_g = Stats_1.Stat.Create("GenerateSplinePoints");
AutoPilotUtil.F_g = Stats_1.Stat.Create("IsNearRoadWay");
AutoPilotUtil.V_g = Stats_1.Stat.Create("ProcessRoadwaySpline");
AutoPilotUtil.N_g = Stats_1.Stat.Create("CheckReachEnd");
AutoPilotUtil.ugg = Stats_1.Stat.Create("ProcessSplinePointsForAutoPilotRoute");
AutoPilotUtil._gg = Stats_1.Stat.Create("GetDistanceAlongSplineAtWorldLocation");
//# sourceMappingURL=AutoPilotUtil.js.map
