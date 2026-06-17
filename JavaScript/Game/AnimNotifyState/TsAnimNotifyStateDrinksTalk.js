"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const UE = require("ue"),
    FNameUtil_1 = require("../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../Core/Utils/Math/Vector");
class TsAnimNotifyStateDrinksTalk extends UE.KuroAnimNotifyState {
    constructor() {
        super(...arguments), this.bIsTick = !1, this.bUseSocketPosition = !1, this.AttachTimeLength = 0, this
            .ActorTag = void 0, this.AttachSocketName = void 0, this.bIsPlayAnimSeq = !1, this.BatchSocketName =
            FNameUtil_1.FNameUtil.NONE, this.AnimSeq = void 0, this.HighCurve = void 0, this.MPCObject = void 0,
            this.IsAttach = !1, this.ActorLocation = Vector_1.Vector.Create(), this.ActorRotation = Rotator_1
            .Rotator.Create(), this.CupActor = void 0
    }
    Constructor() {
        this.ActorLocation = Vector_1.Vector.Create(), this.ActorRotation = Rotator_1.Rotator.Create()
    }
    K2_NotifyBegin(t, i, s) {
        return this.IsAttach = !1, this.CupActor = UE.KuroCollectActorComponent.GetActorWithTag(this.ActorTag,
                0), !!this.CupActor && (this.ActorLocation = Vector_1.Vector.Create(), this.ActorRotation =
                Rotator_1.Rotator.Create(), this.ActorLocation.FromUeVector(this.CupActor
                .D_K2_GetActorLocation()), this.ActorRotation.FromUeRotator(this.CupActor
            .K2_GetActorRotation()), this.CupActor.IsTick = this.bIsTick, this.CupActor
                .UseLiquidSocketPosition = this.bUseSocketPosition, this.CupActor.BatchSocketName = this
                .BatchSocketName, !!(this.AnimSeq?.IsValid() && this.bUseSocketPosition && this.bIsPlayAnimSeq)
                ) && (this.CupActor.UpdateGobletLiguid(), this.CupActor.Liquid.SetAnimationMode(1), this
                .CupActor.Liquid.PlayAnimation(this.AnimSeq, !1), !0)
    }
    K2_NotifyTick(t, i, s) {
        if (!this.CupActor?.IsValid()) return !1;
        !this.IsAttach && this.CurrentTimeLength >= this.AttachTimeLength && (this.CupActor
            .K2_AttachToComponent(t, this.bUseSocketPosition ? FNameUtil_1.FNameUtil.GetDynamicFName(
                "Root") : this.AttachSocketName, 2, 2, 2, !0, !0), this.IsAttach = !0);
        t = UE.KuroCurveLibrary.GetValue_Float(this.HighCurve, this.CurrentTimeLength);
        return this.CupActor.Water_HighProcess = t, !0
    }
    K2_NotifyEnd(t, i) {
        if (!this.CupActor?.IsValid()) return !1;
        this.CupActor.K2_DetachFromActor(1, 1, 1), this.CupActor.D_K2_SetActorLocation(this.ActorLocation
            .ToUeVector(), !1, void 0, !1), this.CupActor.K2_SetActorRotation(this.ActorRotation
            .ToUeRotator(), !1), this.CupActor.SetActorHiddenInGame(!1), this.CupActor.UpdateGobletLiguid();
        var i = i.GetPlayLength(),
            i = UE.KuroCurveLibrary.GetValue_Float(this.HighCurve, i),
            i = (this.CupActor.Water_HighProcess = i, UE.GameplayStatics.GetWorldOriginLocation(this.CupActor
                .Liquid)),
            i = UE.KismetMathLibrary.Conv_IntVectorToVector(i),
            i = UE.KismetMathLibrary.Conv_VectorToVectorDouble(i),
            s = this.CupActor.Liquid.D_K2_GetComponentLocation(),
            s = UE.KismetMathLibrary.D_Subtract_VectorVector(s, i),
            i = UE.KismetMathLibrary.Conv_VectorDoubleToVector(s);
        return UE.KismetMaterialLibrary.SetVectorParameterValue(this.CupActor.Liquid, this.MPCObject,
            FNameUtil_1.FNameUtil.GetDynamicFName("WaterCenterPosition"), UE.KismetMathLibrary
            .Conv_VectorToLinearColor(i)), this.CupActor.Liquid?.Stop(), this.CupActor.Liquid?.SetAnimation(
            void 0), !(this.CupActor.IsTick = !1)
    }
    GetNotifyName() {
        return "春节活动饮料对话状态"
    }
}
exports.default = TsAnimNotifyStateDrinksTalk;
//# sourceMappingURL=TsAnimNotifyStateDrinksTalk.js.map
