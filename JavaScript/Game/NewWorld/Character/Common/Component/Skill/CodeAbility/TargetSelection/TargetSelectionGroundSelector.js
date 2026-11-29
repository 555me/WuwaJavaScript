"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TargetSelectionGroundSelector = void 0;
const UE = require("ue");
QueryTypeDefine_1 = require("../../../../../../../../Core/Define/QueryTypeDefine");
Vector_1 = require("../../../../../../../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../../../../../../../Core/Utils/TraceElementCommon");
Global_1 = require("../../../../../../../Global");
PROFILE_KEY_FORWARD = "TargetSelectionGroundSelector_Forward";
PROFILE_KEY_CIRCLE = "TargetSelectionGroundSelector_Circle";
PROFILE_KEY_DOWN = "TargetSelectionGroundSelector_Down";
PROFILE_KEY_POINT = "TargetSelectionGroundSelector_Point";
MIN_HORIZONTAL_FORWARD_SIZE_SQUARED = 1e-4;
CIRCLE_RAY_ANGLE_STEP_DEG = 22.5;
BINARY_SEARCH_ITERATION = 8;
POINT_IN_WALL_PROBE_RADIUS = 2;
IMPENETRABLE_BACK_MARGIN = 5;
class TargetSelectionGroundSelector
{
    constructor(e)
    {
        this.SFM = void 0;
        this.MFM = void 0;
        this.EFM = void 0;
        this.IFM = void 0;
        this.TFM = new UE.VectorDouble(0, 0, 0);
        this.RFM = new UE.VectorDouble(0, 0, 0);
        this.wFM = new UE.VectorDouble(0, 0, 0);
        this.LFM = new UE.VectorDouble(0, 0, 0);
        this.kTn = Vector_1.Vector.Create();
        this.PFM = new UE.VectorDouble(0, 0, 0);
        this.vJa = e
    }
    SelectGroundLocation(e, t)
    {
        var r = this.vJa.GetComponent(1);
        _ = r?.Owner;
        if (!r || !_?.IsValid()) return !1;
        var i = _.D_K2_GetActorLocation();
        if (!this.bFM(_)) return !1;
        var s = r.ScaledRadius;
        o = i.X;
        h = i.Y;
        n = i.Z;
        E = this.PFM.X;
        a = this.PFM.Y;
        r = this.DFM(_, i, e.GroundForwardDistance);
        let l = 0;
        if (this.AFM(_, o + E * r, h + a * r, n, s))
        {
            let t = 0;
            i = r;
            for (let e = 0; e < BINARY_SEARCH_ITERATION;
                ++e)
            {
                var m = .5 * (t + i);
                this.AFM(_, o + E * m, h + a * m, n, s) ? i = m : t = m
            }
            l = t
        }
        else l = r;
        return this.wFM.X = o + E * l;
        this.wFM.Y = h + a * l;
        this.wFM.Z = n;
        this.UFM(_; this.wFM, e.GroundTraceHeight, t)
    }
    Clear()
    {
        this.SFM = void 0;
        this.MFM = void 0;
        this.EFM = void 0;
        this.IFM = void 0
    }
    BFM(e, t)
    {
        return !1
    }
    DFM(e, t, i)
    {
        this.wFM.X = t.X + this.PFM.X * i;
        this.wFM.Y = t.Y + this.PFM.Y * i;
        this.wFM.Z = t.Z;
        var r = this.xFM();
        t = (r.WorldContextObject = e, TraceElementCommon_1.TraceElementCommon.SetStartLocation(r, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(r; this.wFM), TraceElementCommon_1.TraceElementCommon.LineTrace(r, PROFILE_KEY_FORWARD));
        _ = t ? r.HitResult : void 0;
        s = _?.bBlockingHit ? _.Actors.Num() : 0;
        if (!_ || s <= 0) return i;
        let o = Number.MAX_VALUE;
        h = !1;
        n = 0;
        for (let e = 0; e < s;
            ++e)
        {
            var E = _.DistanceArray.Get(e);
            E > n && (n = E);
            this.BFM(_, e) && E < o && (o = E; h = !0)
        }
        return h ? Math.max(0, o - IMPENETRABLE_BACK_MARGIN) : this.kFM(e; this.wFM) ? Math.max(0, n - IMPENETRABLE_BACK_MARGIN) : i
    }
    AFM(e, t, i, r, _)
    {
        var s = this.GFM();
        o = (s.WorldContextObject = e; this.TFM.X = t; this.TFM.Y = i; this.TFM.Z = r, Math.max(1, Math.round(360 / CIRCLE_RAY_ANGLE_STEP_DEG)));
        for (let e = 0; e < o;
            ++e)
        {
            var h = e * CIRCLE_RAY_ANGLE_STEP_DEG * Math.PI / 180;
            h = (this.RFM.X = t + Math.cos(h) * _; this.RFM.Y = i + Math.sin(h) * _; this.RFM.Z = r, TraceElementCommon_1.TraceElementCommon.SetStartLocation(s; this.TFM), TraceElementCommon_1.TraceElementCommon.SetEndLocation(s; this.RFM), TraceElementCommon_1.TraceElementCommon.LineTrace(s, PROFILE_KEY_CIRCLE));
            if (h && s.HitResult?.bBlockingHit) return !0
        }
        return !1
    }
    kFM(e, t)
    {
        var i = this.OFM();
        e = (i.WorldContextObject = e; i.Radius = POINT_IN_WALL_PROBE_RADIUS, TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i, t), TraceElementCommon_1.TraceElementCommon.SphereTrace(i, PROFILE_KEY_POINT));
        return e && !0 === i.HitResult?.bBlockingHit
    }
    bFM(e)
    {
        var t = Global_1.Global.CharacterCameraManager.GetActorForwardVector();
        let i = t.X;
        r = t.Y;
        _ = i * i + r * r;
        if (_ <= MIN_HORIZONTAL_FORWARD_SIZE_SQUARED)
        {
            t = e.GetActorForwardVector();
            if (i = t.X; r = t.Y, (_ = i * i + r * r) <= MIN_HORIZONTAL_FORWARD_SIZE_SQUARED) return !1
        }
        e = 1 / Math.sqrt(_);
        return this.PFM.X = i * e;
        this.PFM.Y = r * e, !(this.PFM.Z = 0)
    }
    UFM(e, t, i, r)
    {
        this.LFM.X = t.X;
        this.LFM.Y = t.Y;
        this.LFM.Z = t.Z - i;
        i = this.qFM();
        i.WorldContextObject = e, TraceElementCommon_1.TraceElementCommon.SetStartLocation(i, t), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i; this.LFM);
        e = TraceElementCommon_1.TraceElementCommon.LineTrace(i, PROFILE_KEY_DOWN);
        t = e ? i.HitResult : void 0;
        return !!t?.bBlockingHit && (TraceElementCommon_1.TraceElementCommon.GetHitLocation(t, 0; this.kTn); r.X = this.kTn.X; r.Y = this.kTn.Y; r.Z = this.kTn.Z, !0)
    }
    xFM()
    {
        return this.SFM || (this.SFM = UE.NewObject(UE.TraceLineElement.StaticClass()); this.SFM.bIsSingle = !1; this.SFM.bIgnoreSelf = !0; this.SFM.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock));
        this.SFM
    }
    GFM()
    {
        return this.MFM || (this.MFM = UE.NewObject(UE.TraceLineElement.StaticClass()); this.MFM.bIsSingle = !0; this.MFM.bIgnoreSelf = !0; this.MFM.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock));
        this.MFM
    }
    qFM()
    {
        return this.EFM || (this.EFM = UE.NewObject(UE.TraceLineElement.StaticClass()); this.EFM.bIsSingle = !0; this.EFM.bIgnoreSelf = !0; this.EFM.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock));
        this.EFM
    }
    OFM()
    {
        return this.IFM || (this.IFM = UE.NewObject(UE.TraceSphereElement.StaticClass()); this.IFM.bIsSingle = !0; this.IFM.bIgnoreSelf = !0; this.IFM.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.AcrossBlock));
        this.IFM
    }
}
exports.TargetSelectionGroundSelector = TargetSelectionGroundSelector;
//# sourceMappingURL=TargetSelectionGroundSelector.js.map
