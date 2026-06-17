"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TsKuroSplineConstrainedDragImpl = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    Time_1 = require("../../../../Core/Common/Time"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    GlobalData_1 = require("../../../GlobalData"),
    LevelGeneralContextDefine_1 = require("../../../LevelGamePlay/LevelGeneralContextDefine"),
    LevelGeneralNetworks_1 = require("../../../LevelGamePlay/LevelGeneralNetworks"),
    SplineConstrainedCommonDefine_1 = require(
        "../../../LevelGamePlay/SplineConstrainedDrag/Define/SplineConstrainedCommonDefine"),
    LegacyDaDraggableStateApplier_1 = require(
        "../../../LevelGamePlay/SplineConstrainedDrag/StateApplier/LegacyDaDraggableStateApplier"),
    MaterialParamDraggableStateApplier_1 = require(
        "../../../LevelGamePlay/SplineConstrainedDrag/StateApplier/MaterialParamDraggableStateApplier"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    ColorUtils_1 = require("../../../Utils/ColorUtils"),
    MagneticDragModeStrategy_1 = require("./MagneticDragModeStrategy"),
    ProjectedDragModeStrategy_1 = require("./ProjectedDragModeStrategy");
class TsKuroSplineConstrainedDragImpl {
    constructor(e) {
        if (this.ActorKey = "", this.ConstraintSpline = void 0, this.Actor = void 0, this
            .CurrentDistanceAlongSpline = 0, this.OrientRotationToSpline = !0, this.SeqProgressController = void 0,
            this.CreatureDataId = void 0, this.KeyPointStates = [], this.TempActorPosition = Vector_1.Vector
            .Create(), this.MaxPlaySpeed = 0, this.Stiffness = void 0, this.Damping = void 0, this
            .DraggableActorEffectDa = void 0, this.Condition = void 0, this.CustomStateApplier = void 0, this.cm0 =
            new Map, this.dm0 = void 0, this.u$0 = void 0, this.ActorKey = e.ActorKey, this.ConstraintSpline = e
            .ConstraintSpline, this.Actor = e.Actor, this.SeqProgressController = e.SequenceProgressController, this
            .CreatureDataId = e.CreatureDataId, this.MaxPlaySpeed = e.MaxPlaySpeed ?? 0, this.Stiffness = e
            .Stiffness, this.Damping = e.Damping, this.DraggableActorEffectDa = e.DraggableActorEffectDa, this
            .Condition = e.Condition, this.CustomStateApplier = e.CustomStateApplier, e.KeyPoints)
            for (const t of e.KeyPoints) this.KeyPointStates.push({
                Config: t,
                Position: Vector_1.Vector.Create(t.Position.X ?? 0, t.Position.Y ?? 0, t.Position.Z ?? 0),
                IsInside: !1
            })
    }
    GetConstraintSpline() {
        return this.ConstraintSpline
    }
    GetActor() {
        return this.Actor
    }
    GetActorKey() {
        return this.ActorKey
    }
    GetCustomStateApplier() {
        var e;
        return this.CustomStateApplier || ((e = this.DraggableActorEffectDa) && !StringUtils_1.StringUtils.IsBlank(
                e) ? new LegacyDaDraggableStateApplier_1.LegacyDaDraggableStateApplier(e) :
            new MaterialParamDraggableStateApplier_1.MaterialParamDraggableStateApplier)
    }
    GetCurrentDistanceAlongSpline() {
        return this.CurrentDistanceAlongSpline
    }
    GetMagneticStiffness() {
        return this.Stiffness
    }
    GetMagneticDamping() {
        return this.Damping
    }
    GetCondition() {
        return this.Condition
    }
    GetEntityContext() {
        if (void 0 !== this.CreatureDataId) {
            if (void 0 === this.u$0) {
                var e = ModelManager_1.ModelManager.CreatureModel.GetEntityId(this.CreatureDataId);
                if (0 === e) return;
                this.u$0 = LevelGeneralContextDefine_1.EntityContext.Create(e)
            }
            return this.u$0
        }
    }
    SnapToSpline() {
        var e, t = this.GetConstraintSpline();
        return t && this.Actor?.IsValid() ? (e = this.Actor.D_K2_GetActorLocation(), e = t
            .D_FindInputKeyClosestToWorldLocation(e), t = t.GetDistanceAlongSplineAtSplineInputKey(e), this
            .SetDistanceAlongSpline(t)) : 0
    }
    SetDistanceAlongSpline(e) {
        var t = this.GetConstraintSpline();
        if (!t) return 0;
        if (!this.Actor?.IsValid()) return 0;
        var i = t.GetSplineLength();
        let r = MathUtils_1.MathUtils.Clamp(e, 0, i);
        0 < this.MaxPlaySpeed && ((e = this.MaxPlaySpeed * Time_1.Time.DeltaTimeSeconds) < (s = r - this
            .CurrentDistanceAlongSpline) ? r = this.CurrentDistanceAlongSpline + e : s < -e && (r = this
            .CurrentDistanceAlongSpline - e));
        var s = t.D_GetLocationAtDistanceAlongSpline(r, 1);
        return this.Actor.D_K2_SetActorLocation(s, !0, void 0, !1) && (this.CurrentDistanceAlongSpline = r, this
                .OrientRotationToSpline && (e = t.GetRotationAtDistanceAlongSpline(this.CurrentDistanceAlongSpline,
                    1), this.Actor.K2_SetActorRotation(e, !0)), this.SeqProgressController && 0 < i && (s = this
                    .CurrentDistanceAlongSpline / i, this.SeqProgressController.SetSequenceProgress(s)), this.$zp()
                ), this.CurrentDistanceAlongSpline
    }
    ApplyDragMode(t) {
        if (this.dm0?.Mode !== t) {
            this.dm0 && this.dm0.OnDeactivate();
            let e = this.cm0.get(t);
            e || (e = this.mm0(t), this.cm0.set(t, e)), e.OnActivate(this), this.dm0 = e
        }
    }
    RunCommonEndDrag(e) {
        if (this.dm0 && this.dm0.EndDrag(), e)
            for (const i of this.KeyPointStates) {
                var t;
                i.IsInside && ((t = i.Config)
                    .ReleaseSendSelfEvent && void 0 !== this.CreatureDataId && LevelGeneralNetworks_1
                    .LevelGeneralNetworks.RequestEntitySendEvent(this.CreatureDataId, t.ReleaseSendSelfEvent), t
                    .IsSnapping) && (this.CurrentDistanceAlongSpline = this.Wzp(t))
            }
        return this.CurrentDistanceAlongSpline
    }
    mm0(e) {
        switch (e) {
            case 0:
                return new MagneticDragModeStrategy_1.MagneticDragModeStrategy;
            case 1:
                return new ProjectedDragModeStrategy_1.ProjectedDragModeStrategy;
            default:
                return Log_1.Log.CheckWarn() && Log_1.Log.Warn("LevelPlay", 72,
                    "[TsKuroSplineConstrainedDragImpl] CreateStrategy: unknown mode, fallback to Projected", [
                        "mode", e
                    ]), new MagneticDragModeStrategy_1.MagneticDragModeStrategy
        }
    }
    GetCurrentStrategy() {
        return this.dm0 || this.ApplyDragMode(TsKuroSplineConstrainedDragImpl.gm0), this.dm0
    }
    $zp() {
        if (0 !== this.KeyPointStates.length && this.Actor?.IsValid()) {
            var e = this.Actor.D_K2_GetActorLocation();
            this.TempActorPosition.FromUeVector(e);
            for (const r of this.KeyPointStates) {
                var t = r.IsInside,
                    i = Vector_1.Vector.DistSquared(this.TempActorPosition, r.Position) <= r.Config.Radius * r
                    .Config.Radius;
                !t && i ? (r.IsInside = !0, r.Config.EnterSendSelfEvent && void 0 !== this.CreatureDataId &&
                        LevelGeneralNetworks_1.LevelGeneralNetworks.RequestEntitySendEvent(this.CreatureDataId, r
                            .Config.EnterSendSelfEvent)) : t && !i && (r.IsInside = !1, r.Config
                    .ExitSendSelfEvent) && void 0 !== this.CreatureDataId && LevelGeneralNetworks_1
                    .LevelGeneralNetworks.RequestEntitySendEvent(this.CreatureDataId, r.Config.ExitSendSelfEvent)
            }
            4 <= ModelManager_1.ModelManager.SundryModel.GetModuleDebugLevel(SplineConstrainedCommonDefine_1
                .DEBUG_KEY) && this.Kzp()
        }
    }
    Kzp() {
        for (const r of this.KeyPointStates) {
            var e = r.IsInside ? ColorUtils_1.ColorUtils.LinearGreen : ColorUtils_1.ColorUtils.LinearRed,
                t = r.Position.ToUeVector(),
                i = r.Config.Radius;
            UE.KismetSystemLibrary.D_DrawDebugSphere(GlobalData_1.GlobalData.World, t, i,
                SplineConstrainedCommonDefine_1.DEBUG_DRAW_SEGMENTS, e, SplineConstrainedCommonDefine_1
                .DEBUG_DRAW_DURATION)
        }
    }
    Wzp(e) {
        var t = this.GetConstraintSpline();
        return t ? (e = new UE.VectorDouble(e.Position.X ?? 0, e.Position.Y ?? 0, e.Position.Z ?? 0), e = t
            .D_FindInputKeyClosestToWorldLocation(e), t = t.GetDistanceAlongSplineAtSplineInputKey(e), this
            .SetDistanceAlongSpline(t)) : this.CurrentDistanceAlongSpline
    }
}(exports.TsKuroSplineConstrainedDragImpl = TsKuroSplineConstrainedDragImpl)
.gm0 = 0;
//# sourceMappingURL=KuroSplineConstrainedDragImpl.js.map
