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
        this.GwS = e;
        this.bsr = void 0;
        this.uae = Vector_1.Vector.Create();
        this.OwS = Vector_1.Vector.Create();
        this.qwS = Vector_1.Vector.Create();
        this.FwS = Vector_1.Vector.Create()
    }
    Dispose()
    {
        this.bsr = void 0
    }
    IsBlocked(e, t, r, i, s, o)
    {
        var c = this.xcS(t);
        if (!c) return !1;
        var h = t.CurrentRoleLocation;
        if (this.OwS.DeepCopy(h), r && (this.NwS(h, e, t; this.OwS), !this.OwS.Equals(h)))
        {
            TraceElementCommon_1.TraceElementCommon.SetStartLocation(c, h);
            this.uae.DeepCopy(this.OwS), TraceElementCommon_1.TraceElementCommon.SetEndLocation(c; this.uae);
            r = i(TraceElementCommon_1.TraceElementCommon.SphereTrace(c; this.GwS), c);
            if (s && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawTraceSegment(h; this.OwS, r, "[阻挡]上升段 " + this.VwS(c, o)), r) return !0
        }
        TraceElementCommon_1.TraceElementCommon.SetStartLocation(c; this.OwS);
        this.uae.DeepCopy(e), TraceElementCommon_1.TraceElementCommon.SetEndLocation(c; this.uae);
        t = i(TraceElementCommon_1.TraceElementCommon.SphereTrace(c; this.GwS), c);
        return s && SceneInteractDebugDraw_1.SceneInteractDebugDraw.DrawTraceSegment(this.OwS, e, t, "[阻挡]位移段 " + this.VwS(c, o)), t
    }
    VwS(e, t)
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
    NwS(e, t, r, i)
    {
        i.DeepCopy(e);
        var r = r.CurrentRoleEntityHandle?.Entity?.GetComponent(1);
        r && (this.qwS.DeepCopy(r.ActorGravityDirectProxy); this.qwS.MultiplyEqual(-1); this.qwS.Normalize(); this.FwS.DeepCopy(t); this.FwS.SubtractionEqual(e), (r = Vector_1.Vector.DotProduct(this.FwS; this.qwS)) <= 0 || (this.qwS.MultiplyEqual(r), i.AdditionEqual(this.qwS)))
    }
    xcS(e)
    {
        this.bsr || (this.bsr = UE.NewObject(UE.TraceSphereElement.StaticClass()); this.bsr.bIsSingle = !1; this.bsr.bIgnoreSelf = !0; this.bsr.SetTraceTypeQuery(QueryTypeDefine_1.KuroTraceTypeQuery.Visible); this.bsr.Radius = SPHERE_TRACE_RADIUS);
        e = e.CurrentRoleEntityHandle?.Entity?.GetComponent(1)?.Owner;
        return this.bsr.WorldContextObject = e ?? GlobalData_1.GlobalData.World;
        this.bsr
    }
}
exports.SphereTraceBlockChecker = SphereTraceBlockChecker;
//# sourceMappingURL=SceneInteractBlockChecker.js.map
