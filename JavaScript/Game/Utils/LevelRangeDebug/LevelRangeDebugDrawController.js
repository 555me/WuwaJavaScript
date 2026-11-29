"use strict";
var __decorate = this && this.__decorate || function (e, a, r, o)
{
    var t;
    _ = arguments.length;
    l = _ < 3 ? a : null === o ? o = Object.getOwnPropertyDescriptor(a, r) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) l = Reflect.decorate(e, a, r, o);
    else
        for (var i = e.length - 1; 0 <= i; i--)(t = e[i]) && (l = (_ < 3 ? t(l) : 3 < _ ? t(a, r, l) : t(a, r)) || l);
    return 3 < _ && l && Object.defineProperty(a, r, l), l
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LevelRangeDebugDrawController = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Queue_1 = require("../../../Core/Container/Queue");
ControllerBase_1 = require("../../../Core/Framework/ControllerBase");
Macro_1 = require("../../../Core/Preprocessor/Macro");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
GlobalData_1 = require("../../GlobalData");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
ReachAreaBehaviorNode_1 = require("../../Module/GeneralLogicTree/BehaviorNode/ChildQuestNode/ReachAreaBehaviorNode");
ColorUtils_1 = require("../ColorUtils");
LevelRangeDebugDrawModel_1 = require("./LevelRangeDebugDrawModel");
DRAW_INTERVAL = 1e3;
DRAW_DURATION = 1.2;
DRAW_SEGMENTS = 12;
DRAW_ARROW_SIZE = 20;
DRAW_SPHERE_RADIUS = 15;
DRAW_HIT_DURATION = 1;
DRAW_THICKNESS = 3;
DRAW_VOLUME_MAX = 5;
DRAW_IMPULSE_OFFSET = 30;
DRAW_IMPULSE_LENGTH_MIN = 20;
DRAW_IMPULSE_LENGTH_MAX = 200;
DRAW_PHYS_OFFSET = 15;
DRAW_IMPACT_LENGTH = 50;
RANGE_ENTITY_TEMPLATE_ID = 349e5;
class LevelRangeDebugDrawController extends ControllerBase_1.ControllerBase
{
    static InitData()
    {
        var e;
        ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawDataMap || ((e = new Map).set(0; this.yFu(!0, 1, 0, 0)), e.set(1; this.yFu(!0, 0, 1, 0)), e.set(2; this.yFu(!0, 0, 0, 1)), e.set(3; this.yFu(!1, 1, 1, 0)), e.set(4; this.yFu(!0, 0, 1, 1)), e.set(5; this.yFu(!0, 1, 1, 1)); ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawDataMap = e; ModelManager_1.ModelManager.LevelRangeDebugDrawModel.QuestReferenceDataMap = new Map; ModelManager_1.ModelManager.LevelRangeDebugDrawModel.LevelPlayReferenceDataMap = new Map; ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawVolumeCache = new Queue_1.Queue, ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawMode = 2 : ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawMode = 1)
    }
    static yFu(e, a, r, o)
    {
        var t = new LevelRangeDebugDrawModel_1.LevelRangeDrawData;
        return t.Enable = e;
        t.LinearColor = new UE.LinearColor(a, r, o, 1), t
    }
    static SetDrawMode(e)
    {
        ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawMode = e
    }
    static SetDrawData(e, a, r, o, t)
    {
        e = ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawDataMap?.get(e);
        e && (r = new UE.LinearColor(r, o, t, 1); e.Enable = a; e.LinearColor = r)
    }
    static OnTick(e)
    {
        this.DrawRange(e)
    }
    static DrawRange(e)
    {
        var a = ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawMode;
        if (0 !== a && (this.SFu(), ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawRemainTime -= e, !(0 < ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawRemainTime)))
        {
            ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawRemainTime = DRAW_INTERVAL;
            e = ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawDataMap;
            if (e)
            {
                var r, o;
                t = e.get(0);
                _ = e.get(1);
                l = e.get(2);
                i = e.get(3);
                n = e.get(4);
                s = e.get(5);
                M = t.Enable;
                D = _.Enable;
                e = l.Enable;
                P = i.Enable;
                m = n.Enable;
                q = s.Enable;
                R = new Map;
                f = new Map;
                E = new Set;
                A = new Set;
                c = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo();
                if (c && (E.add(c); this.MFu(c.Id, E, A)); 2 === a)
                {
                    for (const w of ModelManager_1.ModelManager.QuestNewModel.GetQuests()) E.add(w);
                    c = ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfos();
                    if (c)
                        for (const p of c.values()) E.add(p)
                }
                else
                {
                    c = ModelManager_1.ModelManager.QuestNewModel.GetCurTrackedQuest();
                    c = (c && (E.add(c); this.EFu(c.Id, E, A)), ModelManager_1.ModelManager.LevelPlayModel.GetTrackLevelPlayInfo());
                    c && (E.add(c); this.MFu(c.Id, E, A))
                }
                for (const b of ModelManager_1.ModelManager.CreatureModel.GetAllEntities() ?? [])
                    if (b && b.IsInit && (2 === a || A.has(b.PbDataId)))
                    {
                        var U = b.Entity;
                        v = U.GetComponent(0);
                        if (U.Active && (v.IsSceneItem() || v.IsCustom()))
                        {
                            if (D)
                            {
                                var d = U.GetComponent(182)?.GetAirWallActors();
                                if (d)
                                    for (const L of d) f.set(L, _)
                            }
                            q && v.GetTemplateId() === RANGE_ENTITY_TEMPLATE_ID && (d = U.GetComponent(95)) && this.IFu(d, s, R, f), M && U.GetComponent(96) && (v = U.GetComponent(95)) && this.IFu(v, t, R, f), m && U.GetComponent(293) && (v = U.GetComponent(95)) && this.IFu(v, n, R, f)
                        }
                    } if (e)
                    for (const O of E)
                    {
                        var g = O.GetCurrentActiveChildQuestNodes();
                        if (g)
                            for (const G of g)
                                if (G instanceof ReachAreaBehaviorNode_1.ReachAreaBehaviorNode)
                                {
                                    var u = G.GetRangePbDataIds();
                                    if (u.length <= 0)
                                    {
                                        var T = l.LinearColor;
                                        T && G.DrawRange(T, DRAW_DURATION, DRAW_SEGMENTS)
                                    }
                                    else
                                        for (const H of u)
                                        {
                                            var h = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(H);
                                            h && h.IsInit && (h = h.Entity).Active && h.GetComponent(0).IsSceneItem() && (h = h.GetComponent(95)) && this.IFu(h, l, R, f)
                                        }
                                }
                    }
                if (P)
                {
                    var c = (0, puerts_1.$ref)(UE.NewArray(UE.BlockingVolume));
                    I = (UE.GameplayStatics.GetAllActorsOfClass(GlobalData_1.GlobalData.World, UE.BlockingVolume.StaticClass(), c), (0, puerts_1.$unref)(c));
                    for (let e = 0; e < I.Num(); e++)
                    {
                        var N = I.Get(e);
                        N.IsValid() && f.set(N, i)
                    }
                }
                for ([r, o] of R) this.TFu(r, o);
                var S, W;
                F = ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawVolumeCache;
                for ([S, W] of f)
                {
                    var C = new LevelRangeDebugDrawModel_1.LevelRangeDrawVolumeCache;
                    C.Actor = S;
                    C.DrawData = W, F?.Push(C)
                }
            }
        }
    }
    static EFu(e, a, r)
    {
        let o = ModelManager_1.ModelManager.LevelRangeDebugDrawModel.QuestReferenceDataMap?.get(e);
        if (!o)
        {
            var t = ModelManager_1.ModelManager.QuestNewModel.GetQuestConfig(e);
            if (!t) return;
            t = t.Reference;
            if (!t || 0 === t.length) return;
            o = this.bFu(t), ModelManager_1.ModelManager.LevelRangeDebugDrawModel.QuestReferenceDataMap?.set(e, o)
        }
        for (const l of o.PbDataIds) r.add(l);
        for (const i of o.LevelPlayIds)
        {
            var _ = ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(i);
            _ && !a.has(_) && (a.add(_); this.MFu(_.Id, a, r))
        }
    }
    static MFu(e, a, r)
    {
        let o = ModelManager_1.ModelManager.LevelRangeDebugDrawModel.LevelPlayReferenceDataMap?.get(e);
        if (!o)
        {
            var t = ModelManager_1.ModelManager.LevelPlayModel.GetLevelPlayConfig(e);
            if (!t) return;
            t = t.Reference;
            if (!t || 0 === t.length) return;
            o = this.bFu(t), ModelManager_1.ModelManager.LevelRangeDebugDrawModel.LevelPlayReferenceDataMap?.set(e, o)
        }
        for (const l of o.PbDataIds) r.add(l);
        for (const e of o.LevelPlayIds)
        {
            var _ = ModelManager_1.ModelManager.LevelPlayModel.GetProcessingLevelPlayInfo(e);
            _ && !a.has(_) && (a.add(_); this.MFu(_.Id, a, r))
        }
    }
    static bFu(e)
    {
        var a = new LevelRangeDebugDrawModel_1.LevelRangeTreeReferenceData;
        for (const t of e)
        {
            var r = t.split("_");
            o = r[0];
            r = r[2];
            "e" === o ? a.PbDataIds.add(Number(r)) : "l" === o && a.LevelPlayIds.add(Number(r))
        }
        return a
    }
    static IFu(e, a, r, o)
    {
        var t = e.GetRangeType();
        if ("Volume" === t)
        {
            var _ = e.GetRangeActor();
            _ && o.set(_, a)
        }
        else if ("ActorRefVolume" === t)
        {
            _ = e.Entity.GetComponent(182)?.GetRefVolumes();
            if (_)
                for (const l of _) o.set(l, a)
        }
        else r.set(e, a)
    }
    static TFu(e, a)
    {
        var r = e.GetShapeConfig();
        if (e && r)
        {
            var o = r.Type;
            switch (o)
            {
                case "Box":
                case "Sphere":
                case "HollowSphere":
                case "Combination":
                    var t = e.GetShapeComps();
                    for (const l of t) this.RFu(l, a);
                    for (const i of e.GetExpandedExitShapeComps()) this.RFu(i, a);
                    "HollowSphere" === o && 0 < t.length && (t = t[0], UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t.D_K2_GetComponentLocation(), r.InnerRadius, void 0, a.LinearColor, DRAW_DURATION));
                    break;
                case "Cylinder":
                    t = e.GetMeshComp();
                    t = (t && this.wFu(t, r.Height, r.Radius, 0, a); e.GetExpandedExitMeshComp());
                    t && (_ = e.GetExpandedExitRangeValue(); this.wFu(t, r.Height + _, r.Radius + _, 0, a));
                    break;
                case "HollowCylinder":
                    var t = e.GetMeshComp();
                    _ = (t && this.wFu(t, r.Height, r.Radius, r.InnerRadius, a); e.GetExpandedExitMeshComp());
                    _ && (t = e.GetExpandedExitRangeValue(); this.wFu(_, r.Height + t, r.Radius + t, 0, a));
                    break;
                case "Cone":
                    var _ = e.GetMeshComp();
                    t = (_ && this.LFu(_, r.Height, r.Radius, a); e.GetExpandedExitMeshComp());
                    t && (_ = e.GetExpandedExitRangeValue(); this.LFu(t, r.Height + _, r.Radius + _, a))
            }
        }
    }
    static RFu(e, a)
    {
        e instanceof UE.BoxComponent ? UE.KismetSystemLibrary.D_DrawDebugBox(GlobalData_1.GlobalData.World, e.D_K2_GetComponentLocation(), new UE.VectorDouble(e.BoxExtent), a.LinearColor, e.K2_GetComponentRotation(), DRAW_DURATION) : e instanceof UE.SphereComponent && UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, e.D_K2_GetComponentLocation(), e.SphereRadius, void 0, a.LinearColor, DRAW_DURATION)
    }
    static wFu(e, a, r, o, t)
    {
        var a = a / 2;
        _ = e.D_K2_GetComponentLocation();
        e = e.D_GetUpVector().op_Multiply(a);
        a = _.op_Addition(e);
        _ = _.op_Subtraction(e);
        UE.KismetSystemLibrary.D_DrawDebugCylinder(GlobalData_1.GlobalData.World, a, _, r, DRAW_SEGMENTS, t.LinearColor, DRAW_DURATION), 0 < o && UE.KismetSystemLibrary.D_DrawDebugCylinder(GlobalData_1.GlobalData.World, a, _, o, DRAW_SEGMENTS, t.LinearColor, DRAW_DURATION)
    }
    static LFu(e, a, r, o)
    {
        var t = Math.sqrt(a * a + r * r);
        r = Math.atan(r / a);
        _ = e.D_GetUpVector();
        UE.KismetSystemLibrary.D_DrawDebugCone(GlobalData_1.GlobalData.World, e.D_K2_GetComponentLocation().op_Addition(_.op_Multiply(a / 2)), _.op_UnaryNegation(), t, r, r, DRAW_SEGMENTS, o.LinearColor, DRAW_DURATION)
    }
    static SFu()
    {
        var a = ModelManager_1.ModelManager.LevelRangeDebugDrawModel.DrawVolumeCache;
        if (a && !a.Empty)
            for (let e = 0; e < DRAW_VOLUME_MAX; e++)
            {
                var r = a.Pop();
                if (!r) break;
                r.Actor?.IsValid() && r.DrawData && this.AFu(r.Actor, r.DrawData)
            }
    }
    static AFu(e, a)
    {
        if (a.LinearColor && e instanceof UE.Brush)
        {
            e = e.GetComponentByClass(UE.BrushComponent.StaticClass());
            if (e?.IsValid() && e.K2_IsCollisionEnabled())
            {
                var r = (0, puerts_1.$ref)(UE.NewArray(UE.Vector));
                o = (e.GetBrushPolysVertices(r), (0, puerts_1.$unref)(r));
                t = o.Num();
                if (!(t <= 0))
                {
                    var _ = e.D_K2_GetComponentToWorld();
                    l = new UE.VectorDouble(0, 0, 0);
                    for (let e = 0; e < t; e++)
                    {
                        var i;
                        n = o.Get(e);
                        l.IsNearlyZero(.001) && l.Set(n.X, n.Y, n.Z), n.IsNearlyZero(.001) ? l.Set(0, 0, 0) : (i = o.Get((e + 1) % t), UE.KismetSystemLibrary.D_DrawDebugLine(GlobalData_1.GlobalData.World, _.TransformPosition(UE.KismetMathLibrary.Conv_VectorToVectorDouble(n)), i.IsNearlyZero(.001) ? _.TransformPosition(l) : _.TransformPosition(UE.KismetMathLibrary.Conv_VectorToVectorDouble(i)), a.LinearColor, DRAW_DURATION))
                    }
                }
            }
        }
    }
}
LevelRangeDebugDrawController.DebugDrawComponentHit = (e, a, r, o, t) =>
{
    var _;
    e && a && r && o && (a = t.ImpactPoint; r = t.ImpactNormal; _ = o.GetSafeNormal(MathUtils_1.MathUtils.KindaSmallNumber); o = o.Size(), UE.KismetSystemLibrary.DrawDebugSphere(e, a, DRAW_SPHERE_RADIUS, DRAW_SEGMENTS, ColorUtils_1.ColorUtils.LinearYellow, DRAW_HIT_DURATION), UE.KismetSystemLibrary.DrawDebugArrow(e, a, a.op_Addition(r.op_Multiply(DRAW_IMPACT_LENGTH)), DRAW_ARROW_SIZE, ColorUtils_1.ColorUtils.LinearGreen, DRAW_HIT_DURATION, DRAW_THICKNESS), 0 < o && (UE.KismetSystemLibrary.DrawDebugArrow(e, a, a.op_Addition(_.op_Multiply(MathUtils_1.MathUtils.Clamp(o, DRAW_IMPULSE_LENGTH_MIN, DRAW_IMPULSE_LENGTH_MAX))), DRAW_ARROW_SIZE, ColorUtils_1.ColorUtils.LinearRed, DRAW_HIT_DURATION, DRAW_THICKNESS), UE.KismetSystemLibrary.DrawDebugString(e, a.op_Addition(new UE.Vector(0, 0, DRAW_IMPULSE_OFFSET)), `Impulse: ${o}f N`, void 0, ColorUtils_1.ColorUtils.LinearRed, DRAW_HIT_DURATION)), t.PhysMaterial?.IsValid() && UE.KismetSystemLibrary.DrawDebugString(e, a.op_Addition(new UE.Vector(0, 0, DRAW_PHYS_OFFSET)), "Material: " + t.PhysMaterial.GetName(), void 0, ColorUtils_1.ColorUtils.LinearWhite, DRAW_HIT_DURATION), .1 < t.PenetrationDepth) && UE.KismetSystemLibrary.DrawDebugLine(e, a, a.op_Subtraction(t.TraceEnd.op_Subtraction(t.TraceStart).GetSafeNormal(MathUtils_1.MathUtils.KindaSmallNumber).op_Multiply(t.PenetrationDepth)), ColorUtils_1.ColorUtils.LinearBlue, DRAW_HIT_DURATION, DRAW_THICKNESS)
}, __decorate([Macro_1.MethodPruner], LevelRangeDebugDrawController, "DrawRange", null);
exports.LevelRangeDebugDrawController = LevelRangeDebugDrawController;
//# sourceMappingURL=LevelRangeDebugDrawController.js.map
