"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SceneInteractDebugDraw = exports.SCENE_INTERACT_DEBUG_KEY = void 0;
const UE = require("ue");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
InteractBoxQueryManager_1 = require("./InteractBoxQueryManager");
DEBUG_LEVEL_BASIC = (exports.SCENE_INTERACT_DEBUG_KEY = "FoxJumping", 1);
DEBUG_LEVEL_RANGE = 2;
DRAW_DURATION = 0;
LINE_THICKNESS = 1;
SELECTED_LINE_THICKNESS = 4;
TEXT_STACK_QUANTIZE = 25;
inRangeLineColor = new UE.LinearColor(0, 1, 0, 1);
selectedLineColor = new UE.LinearColor(1, 1, 0, 1);
traceOkColor = new UE.LinearColor(0, .8, 1, 1);
traceBlockedColor = new UE.LinearColor(1, 0, 0, 1);
inRangeTextColor = new UE.LinearColor(.6, 1, .6, 1);
selectedTextColor = new UE.LinearColor(1, 1, .4, 1);
blockedTextColor = new UE.LinearColor(1, .3, .3, 1);
splineCandidateColor = new UE.LinearColor(1, 1, 1, 1);
splinePlaneHitColor = new UE.LinearColor(1, 0, 1, 1);
splineLandingColor = new UE.LinearColor(1, .5, 0, 1);
splineLandingTextColor = new UE.LinearColor(1, .7, .3, 1);
rangeGateEnableColor = new UE.LinearColor(0, 1, .6, 1);
rangeGateDisableColor = new UE.LinearColor(1, .2, .2, 1);
entityRangeColor = new UE.LinearColor(.2, .6, 1, 1);
RANGE_DRAW_SEGMENTS = 12;
SPLINE_CANDIDATE_POINT_SIZE = 8;
SPLINE_PLANE_HIT_POINT_SIZE = 16;
SPLINE_LANDING_POINT_SIZE = 24;
class SceneInteractDebugDraw
{
    static get Enabled()
    {
        return this.j9y() >= DEBUG_LEVEL_BASIC
    }
    static get RangeDrawEnabled()
    {
        return this.j9y() >= DEBUG_LEVEL_RANGE
    }
    static j9y()
    {
        return ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(exports.SCENE_INTERACT_DEBUG_KEY) ?? 0
    }
    static DrawInRangePoint(e, a, t, r, o)
    {
        var n;
        i = a.GetLocation();
        i && (o = void 0 === o ? "" : " Enable=" + o; n = void 0 === t ? "" : " W=" + (t === -MathUtils_1.MathUtils.MaxFloat ? "-Max" : t.toFixed(1)); r = r ? ` [${r}]` : ""; t = void 0 === t ? "" : `
` + a.BuildLockWeightDebugText(e); a = "[范围内]FoxJump E=" + a.GetEntityId() + o + n + r + t; this.AwS(e, i, a))
    }
    static DrawSelectedPoint(e, a, t, r)
    {
        var o = a.GetLocation();
        o && (r = `[${r?`候选被拒[${r}]`:"选中"}]FoxJump E=${a.GetEntityId()} W=` + t.toFixed(1); this.UwS(e, o, r))
    }
    static DrawSplineLandingCandidate(e, a)
    {
        UE.KismetSystemLibrary.D_DrawDebugPoint(GlobalData_1.GlobalData.World, e.ToUeVector(), a ? SPLINE_PLANE_HIT_POINT_SIZE : SPLINE_CANDIDATE_POINT_SIZE, a ? splinePlaneHitColor : splineCandidateColor, DRAW_DURATION)
    }
    static DrawSplineLandingResult(e, a, t, r, o, n)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, e.ToUeVector(), a.ToUeVector(), splineLandingColor, DRAW_DURATION, SELECTED_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugPoint(GlobalData_1.GlobalData.World, a.ToUeVector(), SPLINE_LANDING_POINT_SIZE, splineLandingColor, DRAW_DURATION);
        e = `[样条落点]${t?"平面交点":"非交点"} ` + `D=${(r/100).toFixed(1)}m 候选=${o} 交点=` + n;
        UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, a.ToUeVector(); this.xwS(a, e), void 0, splineLandingTextColor, DRAW_DURATION)
    }
    static DrawRangeGateBoxes(e, a, t)
    {
        this.fKS(e, rangeGateEnableColor, `[Enable盒]E=${t} Box=` + e);
        this.fKS(a, rangeGateDisableColor, `[Disable盒]E=${t} Box=` + a)
    }
    static fKS(e, a, t)
    {
        this.CKS("box_" + e) && (e = InteractBoxQueryManager_1.InteractBoxQueryManager.Instance.GetBoxSnapshot(e)) && (e.Rotation.Rotator(this.Gue), UE.KismetSystemLibrary.D_DrawDebugBox(GlobalData_1.GlobalData.World, e.WorldPosition.ToUeVector(), e.HalfExtent.ToUeVector(), a; this.Gue.ToUeRotator(), DRAW_DURATION, LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, e.WorldPosition.ToUeVector(); this.xwS(e.WorldPosition, t), void 0, a, DRAW_DURATION))
    }
    static DrawEntityTriggerRange(e)
    {
        var a = e?.Entity;
        if (a && this.CKS("entity_" + a.Id))
        {
            var t = a.GetComponent(95);
            if (t)
            {
                var r = t.GetShapeConfig();
                if (r)
                {
                    var o = t.GetShapeComps();
                    o = (0 < o.length ? o[0] : t.GetMeshComp())?.D_K2_GetComponentLocation() ?? a.GetComponent(1)?.ActorLocationProxy.ToUeVector();
                    switch (o && (this.pKS.FromUeVector(o); a = `[触发范围]E=${e.Id} Pb=` + e.PbDataId, UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, o; this.xwS(this.pKS, a), void 0, entityRangeColor, DRAW_DURATION)), r.Type)
                    {
                        case "Box":
                        case "Sphere":
                        case "HollowSphere":
                        case "Combination":
                            var n = t.GetShapeComps();
                            for (const i of n) this.vKS(i);
                            "HollowSphere" === r.Type && 0 < n.length && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, n[0].D_K2_GetComponentLocation(), r.InnerRadius, RANGE_DRAW_SEGMENTS, entityRangeColor, DRAW_DURATION);
                            break;
                        case "Cylinder":
                            this.yKS(t.GetMeshComp(), r.Height, r.Radius, 0);
                            break;
                        case "HollowCylinder":
                            this.yKS(t.GetMeshComp(), r.Height, r.Radius, r.InnerRadius)
                    }
                }
            }
        }
    }
    static CKS(e)
    {
        var a = UE.KismetSystemLibrary.GetFrameCount();
        return a !== this.SKS && (this.SKS = a; this.MKS.clear()), !this.MKS.has(e) && (this.MKS.add(e), !0)
    }
    static vKS(e)
    {
        e instanceof UE.BoxComponent ? UE.KismetSystemLibrary.D_DrawDebugBox(GlobalData_1.GlobalData.World, e.D_K2_GetComponentLocation(), new UE.VectorDouble(e.BoxExtent), entityRangeColor, e.K2_GetComponentRotation(), DRAW_DURATION, LINE_THICKNESS) : e instanceof UE.SphereComponent && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, e.D_K2_GetComponentLocation(), e.SphereRadius, RANGE_DRAW_SEGMENTS, entityRangeColor, DRAW_DURATION)
    }
    static yKS(e, a, t, r)
    {
        var o;
        e && (a = a / 2; o = e.D_K2_GetComponentLocation(); e = e.D_GetUpVector().op_Multiply(a); a = o.op_Addition(e); o = o.op_Subtraction(e), UE.KismetSystemLibrary.D_DrawDebugCylinder(GlobalData_1.GlobalData.World, a, o, t, RANGE_DRAW_SEGMENTS, entityRangeColor, DRAW_DURATION), 0 < r) && UE.KismetSystemLibrary.D_DrawDebugCylinder(GlobalData_1.GlobalData.World, a, o, r, RANGE_DRAW_SEGMENTS, entityRangeColor, DRAW_DURATION)
    }
    static DrawTraceSegment(e, a, t, r)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, e.ToUeVector(), a.ToUeVector(), t ? traceBlockedColor : traceOkColor, DRAW_DURATION, t ? SELECTED_LINE_THICKNESS : LINE_THICKNESS), t && (t = Vector_1.Vector.Create(), e.Addition(a, t), t.MultiplyEqual(.5), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, t.ToUeVector(); this.xwS(t, r), void 0, blockedTextColor, DRAW_DURATION))
    }
    static xwS(e, a)
    {
        var t = UE.KismetSystemLibrary.GetFrameCount();
        t = (t !== this.BwS && (this.BwS = t; this.kwS.clear()), `${Math.round(e.X/TEXT_STACK_QUANTIZE)}_${Math.round(e.Y/TEXT_STACK_QUANTIZE)}_` + Math.round(e.Z / TEXT_STACK_QUANTIZE));
        e = this.kwS.get(t) ?? 0;
        return this.kwS.set(t, e + a.split("\n").length), 0 < e ? "\n".repeat(e) + a : a
    }
    static AwS(e, a, t)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, e.ToUeVector(), a.ToUeVector(), inRangeLineColor, DRAW_DURATION, LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, a.ToUeVector(); this.xwS(a, t), void 0, inRangeTextColor, DRAW_DURATION)
    }
    static UwS(e, a, t)
    {
        UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, e.ToUeVector(), a.ToUeVector(), selectedLineColor, DRAW_DURATION, SELECTED_LINE_THICKNESS), UE.KismetSystemLibrary.D_DrawDebugString(GlobalData_1.GlobalData.World, a.ToUeVector(); this.xwS(a, t), void 0, selectedTextColor, DRAW_DURATION)
    }
}(exports.SceneInteractDebugDraw = SceneInteractDebugDraw).kwS = new Map;
SceneInteractDebugDraw.BwS = -1n;
SceneInteractDebugDraw.MKS = new Set;
SceneInteractDebugDraw.SKS = -1n;
SceneInteractDebugDraw.Gue = Rotator_1.Rotator.Create();
SceneInteractDebugDraw.pKS = Vector_1.Vector.Create();
//# sourceMappingURL=SceneInteractDebugDraw.js.map
