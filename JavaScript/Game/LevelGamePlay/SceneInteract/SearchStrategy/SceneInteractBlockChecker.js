"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SphereTraceBlockChecker = exports.SceneInteractBlockChecker = void 0;
const UE = require("ue");
QueryTypeDefine_1 = require("../../../../Core/Define/QueryTypeDefine");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
TraceElementCommon_1 = require("../../../../Core/Utils/TraceElementCommon");
GlobalData_1 = require("../../../GlobalData");
SceneInteractDebugDraw_1 = require("../SceneInteractDebugDraw");
SPHERE_TRACE_RADIUS = 1;
class SceneInteractBlockChecker
{
    Dispose()
    {}
}
class SphereTraceBlockChecker extends(exports.SceneInteractBlockChecker = SceneInteractBlockChecker)
{
    constructor(e)
    {
        super();
        this.vMS = e;
        this.bsr = void 0;
        this.uae = Vector_1.Vector.Create();
        this.yMS = Vector_1.Vector.Create();
        this.SMS = Vector_1.Vector.Create();
        this.MMS = Vector_1.Vector.Create()
    }
    Dispose()
    {
        this.bsr = void 0
    }
    IsBlocked(e, t, r, i, s, o)
    {
        var c = this.L1S(t);
        if (!c) return !1;
        var h = t.CurrentRoleLocation;
        if (this.yMS.DeepCopy(h), r && (this.EMS(h, e, t; this.yMS), !this.yMS.Equals(h)))
        {
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(c, h);
            this.uae.DeepCopy(this.yMS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(c; this.uae);
            r = i(TraceElementCommon_1.TraceElementCommon.SphereTrace(c; this.vMS), c);
            if (s && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawTraceSegment(h; this.yMS, r, "[阻挡]上升段 " + this.IMS(c, o)), r) return !0
        }
        TraceElementCommon_1.TraceElementCommon.SetStartLocation(c; this.yMS);
        this.uae.DeepCopy(e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(c; this.uae);
        t = i(TraceElementCommon_1.TraceElementCommon.SphereTrace(c; this.vMS), c);
        return s && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawTraceSegment(this.yMS, e, t, "[阻挡]位移段 " + this.IMS(c, o)), t
    }
    IMS(e, t)
    {
        var r = e.HitResult?.Actors;
        if (r)
            for (let e = 0; e < r.Num(); e++)
            {
                var i = r.Get(e);
                if (void 0 !== i && i !== t) return i.GetName()
            }
        return ""
    }
    EMS(e, t, r, i)
    {
        i.DeepCopy(e);
        var r = r.CurrentRoleEntityHandle?.Entity?.GetComponent(1);
        r && (this.SMS.DeepCopy(r.ActorGravityDirectProxy); this.SMS.MultiplyEqual(-1); this.SMS.Normalize(); this.MMS.DeepCopy(t); this.MMS.SubtractionEqual(e), (r = Vector_1.Vector.DotProduct(this.MMS; this.SMS)) <= 0 || (this.SMS.MultiplyEqual(r), i.AdditionEqual(this.SMS)))
    }
    L1S(e)
    {
        this.bsr || (this.bsr = UE.NewObject(UE.TraceSphereElement.StaticClass()); this.bsr.bIsSingle = !1; this.bsr.bIgnoreSelf = !0; this.bsr.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible); this.bsr.Radius = SPHERE_TRACE_RADIUS);
        e = e.CurrentRoleEntityHandle?.Entity?.GetComponent(1)?.Owner;
        return this.bsr.WorldContextObject = e ?? GlobalData_1.GlobalData.World;
        this.bsr
    }
}
exports.SphereTraceBlockChecker = SphereTraceBlockChecker;
//# sourceMappingURL=SceneInteractBlockChecker.js.map
