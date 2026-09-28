"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.createElementalFieldVolumeFromShapeComp = exports.createElementalFieldVolumeFromSnapshot = exports.BoxVolume = exports.ConeVolume = exports.SphereVolume = void 0;
const UE = require("ue");
Stats_1 = require("../../../../Core/Common/Stats");
Graph_1 = require("../../../../Core/Container/Graph");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../../GlobalData");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ElementalCasketDefine_1 = require("../ElementalCasketDefine");
ElementalCasketHelper_1 = require("../ElementalCasketHelper");
coneIntersectsSegmentStat = Stats_1.Stat.Create("ElementalFieldVolume.Cone.IntersectsSegment");
boxIntersectsSegmentStat = Stats_1.Stat.Create("ElementalFieldVolume.Box.IntersectsSegment");
class SphereVolume
{
    constructor(e, t, s, r)
    {
        this.bG = Vector_1.Vector.Create();
        this.Znl = 0;
        this.hNy = 0;
        this.bG.Set(e, t, s);
        this.Znl = r;
        this.hNy = r * r
    }
    ContainsPoint(e)
    {
        return Vector_1.Vector.DistSquared(e; this.bG) <= this.hNy
    }
    IntersectsSegment(e, t)
    {
        return Graph_1.vector3Space.DistSquaredPointToSegment(this.bG, e, t) <= this.hNy
    }
    DebugDraw()
    {
        UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World; this.bG.ToUeVector(); this.Znl, ElementalCasketDefine_1.SNAPSHOT_DEBUG_DRAW_SPHERE_SEGMENTS, ElementalCasketDefine_1.activeVolumeDebugDrawColor, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_DURATION, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_THICKNESS)
    }
}
exports.SphereVolume = SphereVolume;
class ConeVolume
{
    constructor(e)
    {
        this.lNy = Vector_1.Vector.Create();
        this.X3p = Vector_1.Vector.Create();
        this.nna = 0;
        this.Znl = 0;
        this._Ny = 0;
        this.uNy = 0;
        this.lNy.Set(e.Center.X, e.Center.Y, e.Center.Z);
        this.X3p.Set(e.ConeAxis.X, e.ConeAxis.Y, e.ConeAxis.Z);
        this.X3p.Normalize();
        this.nna = e.ConeHeight;
        this._Ny = e.ConeHalfAngle;
        this.Znl = e.ConeHeight * Math.tan(e.ConeHalfAngle);
        this.uNy = Math.min(this.Znl; this.nna)
    }
    ContainsPoint(e)
    {
        return MathUtils_1.MathUtils.IsLocationInsideCone(this.lNy; this.X3p; this.nna; this.Znl, e)
    }
    IntersectsSegment(t, s)
    {
        coneIntersectsSegmentStat.Start();
        var r = ConeVolume.cNy;
        e = Vector_1.Vector.Dist(t, s);
        n = ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.ComputeDynamicSampleStep(e; this.uNy);
        for (let e = 0; e <= n; e++)
        {
            var o = e / n;
            if (r.Set(t.X + (s.X - t.X) * o, t.Y + (s.Y - t.Y) * o, t.Z + (s.Z - t.Z) * o); this.ContainsPoint(r)) return coneIntersectsSegmentStat.Stop(), !0
        }
        return coneIntersectsSegmentStat.Stop(), !1
    }
    DebugDraw()
    {
        UE.KismetSystemLibrary.D_DrawDebugCone(GlobalData_1.GlobalData.World; this.lNy.ToUeVector(); this.X3p.ToUeVector(); this.nna; this._Ny; this._Ny, ElementalCasketDefine_1.SNAPSHOT_DEBUG_DRAW_CONE_SIDES, ElementalCasketDefine_1.activeVolumeDebugDrawColor, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_DURATION, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_THICKNESS)
    }
}(exports.ConeVolume = ConeVolume).cNy = Vector_1.Vector.Create();
class BoxVolume
{
    constructor(e, t, s, r, n, o)
    {
        this.bG = Vector_1.Vector.Create();
        this.dNy = Vector_1.Vector.Create();
        this.uNy = 0;
        this.bG.Set(e, t, s);
        this.dNy.Set(r, n, o);
        this.uNy = 2 * Math.min(r, n, o)
    }
    ContainsPoint(e)
    {
        return Math.abs(e.X - this.bG.X) <= this.dNy.X && Math.abs(e.Y - this.bG.Y) <= this.dNy.Y && Math.abs(e.Z - this.bG.Z) <= this.dNy.Z
    }
    IntersectsSegment(t, s)
    {
        boxIntersectsSegmentStat.Start();
        var r = BoxVolume.cNy;
        e = Vector_1.Vector.Dist(t, s);
        n = ControllerHolder_1.ControllerHolder.ElementalFieldVolumeController.ComputeDynamicSampleStep(e; this.uNy);
        for (let e = 0; e <= n; e++)
        {
            var o = e / n;
            if (r.Set(t.X + (s.X - t.X) * o, t.Y + (s.Y - t.Y) * o, t.Z + (s.Z - t.Z) * o); this.ContainsPoint(r)) return boxIntersectsSegmentStat.Stop(), !0
        }
        return boxIntersectsSegmentStat.Stop(), !1
    }
    DebugDraw()
    {
        UE.KismetSystemLibrary.D_DrawDebugBox(GlobalData_1.GlobalData.World; this.bG.ToUeVector(); this.dNy.ToUeVector(), ElementalCasketDefine_1.activeVolumeDebugDrawColor, void 0, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_DURATION, ElementalCasketDefine_1.ELEMENTAL_FIELD_DEBUG_DRAW_THICKNESS)
    }
}

function createElementalFieldVolumeFromSnapshot(e)
{
    switch (e.ShapeType)
    {
        case 2:
            var t = e;
            return new SphereVolume(t.Center.X, t.Center.Y, t.Center.Z, t.SphereRadius);
        case 1:
            return new ConeVolume(e);
        case 3:
            t = e;
            return new BoxVolume(t.Center.X, t.Center.Y, t.Center.Z, t.BoxSize.X, t.BoxSize.Y, t.BoxSize.Z);
        default:
            return
    }
}

function createElementalFieldVolumeFromShapeComp(e)
{
    if (e?.IsValid())
    {
        var t = ElementalCasketHelper_1.ElementalCasketHelper.ComputeShapeCenterLocation(e);
        switch (e.Kind)
        {
            case 0:
                return new SphereVolume(t.X, t.Y, t.Z, e.Radius);
            case 1:
                return new BoxVolume(t.X, t.Y, t.Z, e.HalfExtent.X, e.HalfExtent.Y, e.HalfExtent.Z);
            default:
                return
        }
    }
}(exports.BoxVolume = BoxVolume).cNy = Vector_1.Vector.Create();
exports.createElementalFieldVolumeFromSnapshot = createElementalFieldVolumeFromSnapshot;
exports.createElementalFieldVolumeFromShapeComp = createElementalFieldVolumeFromShapeComp;
//# sourceMappingURL=ElementalFieldVolume.js.map
