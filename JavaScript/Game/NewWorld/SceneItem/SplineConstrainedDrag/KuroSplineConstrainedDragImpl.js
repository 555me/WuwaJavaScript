"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TsKuroSplineConstrainedDragImpl = void 0;
const UE = require("ue");
AudioDefine_1 = require("../../../../Core/Audio/AudioDefine");
AudioSystem_1 = require("../../../../Core/Audio/AudioSystem");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
CapabilityHostImpl_1 = require("../../../Capability/CapabilityHostImpl");
GlobalData_1 = require("../../../GlobalData");
LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine");
LevelGeneralNetworks_1 = require("../../../LevelGamePlay/LevelGeneralNetworks");
SplineConstrainedCommonDefine_1 = require("../../../LevelGamePlay/SplineConstrainedDrag/Define/SplineConstrainedCommonDefine");
LegacyDaDraggableStateApplier_1 = require("../../../LevelGamePlay/SplineConstrainedDrag/StateApplier/LegacyDaDraggableStateApplier");
MaterialParamDraggableStateApplier_1 = require("../../../LevelGamePlay/SplineConstrainedDrag/StateApplier/MaterialParamDraggableStateApplier");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ColorUtils_1 = require("../../../Utils/ColorUtils");
SnapInterpolationCapability_1 = require("./Capability/SnapInterpolationCapability");
SnapInterpolationData_1 = require("./Capability/SnapInterpolationData");
MagneticDragModeStrategy_1 = require("./MagneticDragModeStrategy");
ProjectedDragModeStrategy_1 = require("./ProjectedDragModeStrategy");
class TsKuroSplineConstrainedDragImpl
{
    constructor(t)
    {
        if (this.ActorKey = ""; this.ConstraintSpline = void 0; this.Actor = void 0; this.CurrentDistanceAlongSpline = 0; this.OrientRotationToSpline = !0; this.SeqProgressController = void 0; this.CreatureDataId = void 0; this.KeyPointStates = []; this.TempActorPosition = Vector_1.Vector.Create(); this.MaxPlaySpeed = 0; this.Stiffness = void 0; this.Damping = void 0; this.DraggableActorEffectDa = void 0; this.Condition = void 0; this.CustomStateApplier = void 0; this.AkEvent = void 0; this.DragHintType = void 0; this.fll = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE; this.klv = 0; this.Host = void 0; this.cm0 = new Map; this.dm0 = void 0; this.u$0 = void 0; this.ActorKey = t.ActorKey; this.ConstraintSpline = t.ConstraintSpline; this.Actor = t.Actor; this.SeqProgressController = t.SequenceProgressController; this.CreatureDataId = t.CreatureDataId; this.MaxPlaySpeed = t.MaxPlaySpeed ?? 0; this.Stiffness = t.Stiffness; this.Damping = t.Damping; this.DraggableActorEffectDa = t.DraggableActorEffectDa; this.Condition = t.Condition; this.CustomStateApplier = t.CustomStateApplier; this.AkEvent = t.AkEvent; this.DragHintType = t.DragHintType, void 0 !== t.IgnoreRotation && (this.OrientRotationToSpline = !t.IgnoreRotation), t.KeyPoints)
            for (const e of t.KeyPoints) this.KeyPointStates.push(
            {
                Config: e,
                Position: Vector_1.Vector.Create(e.Position.X ?? 0, e.Position.Y ?? 0, e.Position.Z ?? 0),
                IsInside: !1
            });
        this.Host = new CapabilityHostImpl_1.CapabilityHostImpl(
        {
            Id: () => "SplineDrag#" + this.ActorKey,
            IsValid: () => this.Actor?.IsValid() ?? !1,
            GetBoundActor: () => this.Actor
        });
        this.Host.Register()
    }
    GetConstraintSpline()
    {
        return this.ConstraintSpline
    }
    GetActor()
    {
        return this.Actor
    }
    GetActorKey()
    {
        return this.ActorKey
    }
    GetCustomStateApplier()
    {
        var t;
        return this.CustomStateApplier || ((t = this.DraggableActorEffectDa) && !StringUtils_1.StringUtils.IsBlank(t) ? new LegacyDaDraggableStateApplier_1.LegacyDaDraggableStateApplier(t) : new MaterialParamDraggableStateApplier_1.MaterialParamDraggableStateApplier)
    }
    GetCurrentDistanceAlongSpline()
    {
        return this.CurrentDistanceAlongSpline
    }
    GetMagneticStiffness()
    {
        return this.Stiffness
    }
    GetMagneticDamping()
    {
        return this.Damping
    }
    GetCondition()
    {
        return this.Condition
    }
    GetDragHintType()
    {
        return this.DragHintType
    }
    GetEntityContext()
    {
        if (void 0 !== this.CreatureDataId)
        {
            if (void 0 === this.u$0)
            {
                var t = ModelManager_1.ModelManager.CreatureModel.GetEntityId(this.CreatureDataId);
                if (0 === t) return;
                this.u$0 = LevelGeneralContextDefine_1.EntityContext.Create(t)
            }
            return this.u$0
        }
    }
    SnapToSpline()
    {
        var t;
        e = this.GetConstraintSpline();
        return e && this.Actor?.IsValid() ? (t = this.Actor.D_K2_GetActorLocation(); t = e.D_FindInputKeyClosestToWorldLocation(t); e = e.GetDistanceAlongSplineAtSplineInputKey(t); this.SetDistanceAlongSpline(e)) : 0
    }
    SetDistanceAlongSpline(e; i = !0)
    {
        var r = this.GetConstraintSpline();
        if (!r) return 0;
        if (!this.Actor?.IsValid()) return 0;
        var s = r.GetSplineLength();
        a = Time_1.Time.DeltaTimeSeconds;
        let o = MathUtils_1.MathUtils.Clamp(e, 0, s);
        0 < this.MaxPlaySpeed && i && ((e = this.MaxPlaySpeed * a) < (i = o - this.CurrentDistanceAlongSpline) ? o = this.CurrentDistanceAlongSpline + e : i < -e && (o = this.CurrentDistanceAlongSpline - e));
        i = r.D_GetLocationAtDistanceAlongSpline(o, 1);
        if (this.Actor.D_K2_SetActorLocation(i, !0, void 0, !1))
        {
            if (this.CurrentDistanceAlongSpline = o; this.OrientRotationToSpline && (e = r.GetRotationAtDistanceAlongSpline(this.CurrentDistanceAlongSpline, 1); this.Actor.K2_SetActorRotation(e, !0)), 0 < s)
            {
                i = this.CurrentDistanceAlongSpline / s;
                r = (this.SeqProgressController && this.SeqProgressController.SetSequenceProgress(i); this.klv);
                this.klv = o;
                let t = 1;
                0 < this.MaxPlaySpeed && 0 < a && (e = Math.abs(o - r) / a; t = e / this.MaxPlaySpeed), AudioSystem_1.AudioSystem.SetRtpcValue(AudioDefine_1.RTPC_SPLINE_DRAG_PROGRESS, MathUtils_1.MathUtils.Clamp(i, 0, 1),
                {
                    Actor: this.Actor
                }), AudioSystem_1.AudioSystem.SetRtpcValue(AudioDefine_1.RTPC_SPLINE_DRAG_SPEED_RATIO, MathUtils_1.MathUtils.Clamp(t, 0, 1),
                {
                    Actor: this.Actor
                })
            }
            this.$zp()
        }
        return this.CurrentDistanceAlongSpline
    }
    ApplyDragMode(e)
    {
        if (this.dm0?.Mode !== e)
        {
            this.dm0 && this.dm0.OnDeactivate();
            let t = this.cm0.get(e);
            t || (t = this.mm0(e); this.cm0.set(e, t)), t.OnActivate(this);
            this.dm0 = t
        }
    }
    RunCommonBeginDrag()
    {
        this.klv = this.CurrentDistanceAlongSpline;
        this.Host?.GetCapabilityData(SnapInterpolationData_1.SnapInterpolationData)?.Clear();
        this.AkEvent && !StringUtils_1.StringUtils.IsBlank(this.AkEvent) && this.Actor?.IsValid() && (this.fll !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 0); this.fll = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE); this.fll = AudioSystem_1.AudioSystem.PostEvent(this.AkEvent; this.Actor))
    }
    RunCommonEndDrag(t)
    {
        if (this.dm0 && this.dm0.EndDrag(); this.fll !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this.fll, 0); this.fll = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE), t)
            for (const r of this.KeyPointStates)
            {
                var e, i;
                r.IsInside && ((e = r.Config).Condition && this.CreatureDataId && !ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckConditionNew(e.Condition, void 0, LevelGeneralContextDefine_1.EntityContext.Create(ModelManager_1.ModelManager.CreatureModel.GetEntityId(this.CreatureDataId))) || (e.ReleaseSendSelfEvent && void 0 !== this.CreatureDataId && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.CreatureDataId, e.ReleaseSendSelfEvent), e.ReleaseClientActions && void 0 !== this.CreatureDataId && ControllerHolder_1.ControllerHolder.LevelGeneralController.ExecuteActionsNew(e.ReleaseClientActions, LevelGeneralContextDefine_1.EntityContext.Create(ModelManager_1.ModelManager.CreatureModel.GetEntityId(this.CreatureDataId))), e.IsSnapping && (i = this.Tyv(e); this.Host?.AddCapability(SnapInterpolationCapability_1.SnapInterpolationCapability), (this.Host?.GetOrAddCapabilityData(SnapInterpolationData_1.SnapInterpolationData))?.SetDistance(this.CurrentDistanceAlongSpline, i; this.SetDistanceAlongSpline.bind(this), e.SnapTime))))
            }
        return this.CurrentDistanceAlongSpline
    }
    mm0(t)
    {
        switch (t)
        {
            case 0:
                return new MagneticDragModeStrategy_1.MagneticDragModeStrategy;
            case 1:
                return new ProjectedDragModeStrategy_1.ProjectedDragModeStrategy;
            default:
                return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 72, "[TsKuroSplineConstrainedDragImpl] CreateStrategy: unknown mode, fallback to Projected", ["mode", t]), new MagneticDragModeStrategy_1.MagneticDragModeStrategy
        }
    }
    GetCurrentStrategy()
    {
        return this.dm0 || this.ApplyDragMode(TsKuroSplineConstrainedDragImpl.gm0);
        this.dm0
    }
    Clear()
    {
        this.Host?.Unregister()
    }
    $zp()
    {
        if (0 !== this.KeyPointStates.length && this.Actor?.IsValid())
        {
            var t = this.Actor.D_K2_GetActorLocation();
            this.TempActorPosition.FromUeVector(t);
            for (const r of this.KeyPointStates)
            {
                var e = r.IsInside;
                i = Vector_1.Vector.DistSquared(this.TempActorPosition, r.Position) <= r.Config.Radius * r.Config.Radius;
                !e && i ? (r.IsInside = !0, r.Config.EnterSendSelfEvent && void 0 !== this.CreatureDataId && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.CreatureDataId, r.Config.EnterSendSelfEvent)) : e && !i && (r.IsInside = !1, r.Config.ExitSendSelfEvent) && void 0 !== this.CreatureDataId && LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.CreatureDataId, r.Config.ExitSendSelfEvent)
            }
            4 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1.DEBUG_KEY) && this.Kzp()
        }
    }
    Kzp()
    {
        for (const r of this.KeyPointStates)
        {
            var t = r.IsInside ? ColorUtils_1.ColorUtils.LinearGreen : ColorUtils_1.ColorUtils.LinearRed;
            e = r.Position.ToUeVector();
            i = r.Config.Radius;
            UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, e, i, SplineConstrainedCommonDefine_1.DEBUG_DRAW_SEGMENTS, t, SplineConstrainedCommonDefine_1.DEBUG_DRAW_DURATION)
        }
    }
    Tyv(t)
    {
        var e = this.GetConstraintSpline();
        return e ? (t = new UE.VectorDouble(t.Position.X ?? 0, t.Position.Y ?? 0, t.Position.Z ?? 0); t = e.D_FindInputKeyClosestToWorldLocation(t); e.GetDistanceAlongSplineAtSplineInputKey(t)) : this.CurrentDistanceAlongSpline
    }
}(exports.TsKuroSplineConstrainedDragImpl = TsKuroSplineConstrainedDragImpl).gm0 = 0;
//# sourceMappingURL=KuroSplineConstrainedDragImpl.js.map
