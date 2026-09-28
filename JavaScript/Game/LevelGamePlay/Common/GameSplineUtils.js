"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GameSplineUtils = void 0;
const UE = require("ue");
ActorSystem_1 = require("../../../Core/Actor/ActorSystem");
Info_1 = require("../../../Core/Common/Info");
Log_1 = require("../../../Core/Common/Log");
Rotator_1 = require("../../../Core/Utils/Math/Rotator");
Vector_1 = require("../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../Core/Utils/MathUtils");
ObjectUtils_1 = require("../../../Core/Utils/ObjectUtils");
StringUtils_1 = require("../../../Core/Utils/StringUtils");
IComponent_1 = require("../../../UniverseEditor/Interface/IComponent");
EffectContext_1 = require("../../Effect/EffectContext/EffectContext");
EffectSystem_1 = require("../../Effect/EffectSystem");
GlobalData_1 = require("../../GlobalData");
ModelManager_1 = require("../../Manager/ModelManager");
DEBUG_DRAW_SPLINE_SAMPLE_STEP = 50;
DEBUG_DRAW_SPLINE_LINE_THICKNESS = 2;
DEBUG_DRAW_SPLINE_KEY_POINT_SIZE = 20;
DEBUG_DRAW_SPLINE_PERSISTENT_DURATION = 1e8;
splineDebugColors = [new UE.LinearColor(1, 0, 0, 1), new UE.LinearColor(0, 1, 0, 1), new UE.LinearColor(0, .4, 1, 1), new UE.LinearColor(1, 1, 0, 1), new UE.LinearColor(1, 0, 1, 1), new UE.LinearColor(0, 1, 1, 1), new UE.LinearColor(1, .5, 0, 1), new UE.LinearColor(.6, 0, 1, 1)];
class GameSplineUtils
{
    static InitGameSpline(e, t)
    {
        let o = Vector_1.Vector.ZeroVectorDouble;
        let r = void 0;
        i = !1;
        if (e.IsA(UE.BP_BasePathLine_C.StaticClass()))
        {
            var n = e;
            a = (r = n.Spline, UE.KismetMathLibrary.Conv_VectorToVectorDouble(n.OriginalLocation));
            o = a;
            i = n.IsAttachedToEntity, GlobalData_1.GlobalData.IsPlayInEditor && t && (n.DebugTarget = t.Owner)
        }
        else
        {
            if (!e.IsA(UE.BP_MovePathLine_C.StaticClass())) return Log_1.Log.CheckError() && Log_1.Log.Error("Level", 7, "加载的内容不是支持的Spline", ["AssetType";
e.GetName()]), r;
            a = e;
            n = (r = a.Spline, UE.KismetMathLibrary.Conv_VectorToVectorDouble(a.OriginalLocation));
            o = n;
            i = a.IsAttachedToEntity, GlobalData_1.GlobalData.IsPlayInEditor && t && (a.DebugTarget = t.Owner)
        }
        return r && ObjectUtils_1.ObjectUtils.IsValid(r) && (i && t ? e.D_K2_SetActorLocationAndRotation(t.ActorLocation, t.ActorRotation, !1, void 0, !1) : e.D_K2_SetActorLocationAndRotation(o, Rotator_1.Rotator.ZeroRotator, !1, void 0, !1)), r
    }
    static InitGameSplineBySplineEntity(t, o)
    {
        if (o?.IsValid())
        {
            let e = o.GetComponentByClass(UE.SplineComponent.StaticClass());
            e?.IsValid() || (e = o.AddComponentByClass(UE.SplineComponent.StaticClass(), !1, MathUtils_1.MathUtils.DefaultTransform, !1));
            var r = ModelManager_1.ModelManager.CreatureModel.GetCompleteEntityData(t);
            if (r)
            {
                var i = Vector_1.Vector.Create(r.Transform?.Pos?.X ?? 0, r.Transform?.Pos?.Y ?? 0, r.Transform?.Pos?.Z ?? 0);
                n = Rotator_1.Rotator.Create(r.Transform?.Rot?.Y ?? 0, r.Transform?.Rot?.Z ?? 0, r.Transform?.Rot?.X ?? 0);
                r = (0, IComponent_1.getComponent)(r.ComponentsData, "SplineComponent");
                if (r) return o.D_K2_SetActorLocationAndRotation(i.ToUeVector(), n.ToUeRotator(), !1, void 0, !1);
                i = r.Option, e.ClearSplinePoints();
                n = this.CreateCommonPoints(i.Points), e.AddPoints(n);
                o.SplineData = r.Option, e.UpdateSpline(), e;
                Log_1.Log.CheckError() && Log_1.Log.Error("Level", 32, "[InitGameSplineBySplineEntity] 找不到pdDataId对应的ComponentsData找不到SplineComponent", ["pbDataId", t])
            }
            else Log_1.Log.CheckError() && Log_1.Log.Error("Level", 32, "[InitGameSplineBySplineEntity] 找不到pdDataId对应的数据", ["pbDataId", t])
        }
    }
    static CreateCommonPoints(t)
    {
        var o = UE.NewArray(UE.SplinePoint);
        if (0 < t.length)
        {
            var r = [];
            i = [];
            n = [];
            a = [];
            _ = [];
            for (const l of t)
            {
                var e = Vector_1.Vector.Create(l.Position.X ?? 0, l.Position.Y ?? 0, l.Position.Z ?? 0);
                e = (r.push(e), Rotator_1.Rotator.Create(l.Rotation?.Y ?? 0, l.Rotation?.Z ?? 0, l.Rotation?.X ?? 0));
                e = (i.push(e), Vector_1.Vector.Create(l.ArriveTangent.X ?? 0, l.ArriveTangent.Y ?? 0, l.ArriveTangent.Z ?? 0));
                e = (n.push(e), Vector_1.Vector.Create(l.LeaveTangent.X ?? 0, l.LeaveTangent.Y ?? 0, l.LeaveTangent.Z ?? 0));
                switch (a.push(e), l.LineType)
                {
                    case IComponent_1.ESplineLine.Linear:
                        _.push(0);
                        break;
                    case IComponent_1.ESplineLine.CurveCustomTangent:
                        _.push(4);
                        break;
                    case IComponent_1.ESplineLine.Curve:
                        _.push(1);
                        break;
                    case IComponent_1.ESplineLine.Constant:
                        _.push(2)
                }
            }
            for (let e = 0; e < t.length; e++)
            {
                var E = new UE.SplinePoint(e, r[e].ToUeVectorOld(), n[e].ToUeVectorOld(), a[e].ToUeVectorOld(), i[e].ToUeRotator(), Vector_1.Vector.OneVector, _[e]);
                o.Add(E)
            }
        }
        return o
    }
    static GenerateGuideEffect(e, t, o)
    {
        var r = ActorSystem_1.ActorSystem.Get(UE.BP_BasePathLine_C.StaticClass(), MathUtils_1.MathUtils.DefaultTransformDouble);
        e = (r.D_K2_SetActorLocation(e.ToUeVector(), !1, void 0, !0); r.GetComponentByClass(UE.SplineComponent.StaticClass()));
        t = (e.D_SetSplinePoints(t, 0, !0), EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, o, "[GameSplineUtils.GenerateEffectHandle]", new EffectContext_1.EffectContext(void 0, r)));
        if (EffectSystem_1.EffectSystem.IsValid(t)) return EffectSystem_1.EffectSystem.GetEffectActor(t).K2_AttachToActor(r, void 0, 2, 2, 2, !1),
        {
            EffectHandle: t,
            SplineActor: r,
            SplineComp: e
        }
    }
    static GenerateGuideEffectWithSplineData(e, t, o)
    {
        if (!StringUtils_1.StringUtils.IsEmpty(o))
        {
            var e = ActorSystem_1.ActorSystem.Get(UE.BP_BasePathLine_C.StaticClass(), e);
            r = e.GetComponentByClass(UE.SplineComponent.StaticClass());
            t = (r.ClearSplinePoints(); this.CreateCommonPoints(t));
            t = (r.AddPoints(t), EffectSystem_1.EffectSystem.SpawnEffect(GlobalData_1.GlobalData.World, MathUtils_1.MathUtils.DefaultTransformDouble, o, "[GameSplineUtils.GenerateEffectHandle]", new EffectContext_1.EffectContext(void 0, e)));
            if (EffectSystem_1.EffectSystem.IsValid(t)) return EffectSystem_1.EffectSystem.GetEffectActor(t).K2_AttachToActor(e, void 0, 2, 2, 2, !1),
            {
                EffectHandle: t,
                SplineActor: e,
                SplineComp: r
            }
        }
    }
    static SpawnSplineHostActor(e, t)
    {
        var o = ActorSystem_1.ActorSystem.Get(UE.Actor.StaticClass(), void 0);
        if (o)
        {
            if (Info_1.Info.IsPlayInEditor && t && o.SetActorLabel(t), o.D_AddComponentByClass(UE.SceneComponent.StaticClass(), !1, void 0, !1)?.IsValid()) return o.D_K2_SetActorLocation(e, !1, void 0, !0), o;
            Log_1.Log.CheckError() && Log_1.Log.Error("Level", 73, "[GameSplineUtils] SpawnSplineHostActor 添加SceneComponent失败")
        }
        else Log_1.Log.CheckWarn() && Log_1.Log.Warn("Level", 73, "[GameSplineUtils] SpawnSplineHostActor 失败")
    }
    static AddSplineComponent(e, t)
    {
        var o = e.AddComponentByClass(UE.SplineComponent.StaticClass(), !1, new UE.Transform, !1);
        if (o?.IsValid())
        {
            o.ClearSplinePoints();
            var r = e.D_K2_GetActorLocation();
            i = UE.NewArray(UE.SplinePoint);
            for (let e = 0; e < t.length; e++)
            {
                var n = t[e];
                n = new UE.Vector(n.X - r.X, n.Y - r.Y, n.Z - r.Z);
                n = new UE.SplinePoint(e, n, Vector_1.Vector.ZeroVector, Vector_1.Vector.ZeroVector, Rotator_1.Rotator.ZeroRotator, Vector_1.Vector.OneVector, 0);
                i.Add(n)
            }
            return o.AddPoints(i), o.UpdateSpline(), o
        }
    }
    static SpawnEffectAttachedToActor(e, t, o, r, i)
    {
        return StringUtils_1.StringUtils.IsEmpty(o) ? 0 : (i = new EffectContext_1.EffectContext(i, e); t = new UE.TransformDouble(t); t = EffectSystem_1.EffectSystem.SpawnEffect(e, t, o, r, i), EffectSystem_1.EffectSystem.IsValid(t) && EffectSystem_1.EffectSystem.GetEffectActor(t)?.K2_AttachToActor(e, void 0, 2, 2, 2, !1), t)
    }
    static DebugDrawSplines(e, t)
    {
        t = ModelManager_1.ModelManager.SundryModel?.GetModuleDebugLevel(t) ?? 0;
        if (!(t < 4))
        {
            var r = GlobalData_1.GlobalData.World;
            if (r)
            {
                var i = DEBUG_DRAW_SPLINE_PERSISTENT_DURATION;
                for (let o = 0; o < e.length; o++)
                {
                    var n = e[o];
                    if (n?.IsValid())
                    {
                        n.SetDrawDebug(!0);
                        var a = splineDebugColors[o % splineDebugColors.length];
                        _ = n.GetSplineLength();
                        let t = n.D_GetLocationAtDistanceAlongSpline(0, 1);
                        for (let e = DEBUG_DRAW_SPLINE_SAMPLE_STEP;; e += DEBUG_DRAW_SPLINE_SAMPLE_STEP)
                        {
                            var E = Math.min(e, _);
                            l = n.D_GetLocationAtDistanceAlongSpline(E, 1);
                            if (UE.KismetSystemLibrary.D_DrawDebugLine(r, t, l, a, i, DEBUG_DRAW_SPLINE_LINE_THICKNESS), _ <= E) break;
                            t = l
                        }
                        var s = n.GetNumberOfSplinePoints();
                        for (let e = 0; e < s; e++)
                        {
                            var f = n.D_GetLocationAtSplinePoint(e, 1);
                            UE.KismetSystemLibrary.D_DrawDebugPoint(r, f, DEBUG_DRAW_SPLINE_KEY_POINT_SIZE, a, i), UE.KismetSystemLibrary.D_DrawDebugString(r, f, `S${o}-P` + e, void 0, a, i)
                        }
                        UE.KismetSystemLibrary.D_DrawDebugString(r, n.D_GetLocationAtDistanceAlongSpline(0, 1), "Spline " + o, void 0, a, i)
                    }
                }
            }
        }
    }
}
exports.GameSplineUtils = GameSplineUtils;
//# sourceMappingURL=GameSplineUtils.js.map
