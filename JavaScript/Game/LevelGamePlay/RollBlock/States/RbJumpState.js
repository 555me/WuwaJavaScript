"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RbJumpState = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    RollBlockDefind_1 = require("../RollBlockDefind"),
    RbBaseMoveState_1 = require("./RbBaseMoveState");
class RbJumpState extends RbBaseMoveState_1.RbBaseMoveState {
    constructor() {
        super(...arguments), this.Info = void 0, this.upn = void 0
    }
    Enter(t) {
        var e, o, i;
        (0, RollBlockDefind_1.isRbBlockJumpState)(t) ? (this.StateName = 2, this.Info = t, void 0 === this
            .upn && this.Qpn(), void 0 === this.upn ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
                "RbJumpState Enter DirectorActor create failed") : this.upn.SequencePlayer.IsPlaying() ? Log_1
            .Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
                "RbJumpState Enter but DirectorActor is playing") : (t = this.upn.DefaultInstanceData, e = this
                .Owner.Transform, o = this.Owner.PbDirToVector(this.Info.Nfu), i = Rotator_1.Rotator.Create(), o
                .Rotation(i), e.SetRotation(new UE.Quat(i.ToUeRotator())), t.TransformOrigin = UE
                .KismetMathLibrary.Conv_TransformDoubleToTransform(e), t.ApplyWorldOrigin = !0, ResourceSystem_1
                .ResourceSystem.LoadAsync(RollBlockDefind_1.RB_JUMP_SEQ_PATH, UE.LevelSequence, t => {
                    var e = this.Owner.GetActor();
                    void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
                        "RbJumpState Enter without Owner Actor") : (this.upn.SetActorTickEnabled(!0),
                        this.upn.SetSequence(t), this.upn.SequencePlayer.OnFinished.Clear(), this.upn
                        .AddBindingByTag(RollBlockDefind_1.RB_SEQ_BINDING_TAG, e), this.upn
                        .SequencePlayer.IsValid() ? (this.upn.SequencePlayer.SetPlayRate(1), this.upn
                            .SequencePlayer.Play(), this.upn.SequencePlayer.OnFinished.Add(() => {
                                this.Dlu(!0)
                            })) : (Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
                            "RbJumpState Enter without SequencePlayer"), this.Dlu()))
                }), this.IsFinishedInternal = !1)) : Log_1.Log.CheckError() && Log_1.Log.Error("RollBlock", 31,
            "RbJumpState Enter without JumpState info")
    }
    Qpn() {
        void 0 === this.upn && (this.upn = ActorSystem_1.ActorSystem.Get(UE.LevelSequenceActor.StaticClass(),
                MathUtils_1.MathUtils.DefaultTransformDouble, void 0, !1), this.upn
            .bOverrideInstanceData = !0)
    }
    Dlu(t = !1) {
        this.upn.SetActorTickEnabled(!1), this.upn.SetSequence(void 0), this.upn.RemoveBindingByTag(
                RollBlockDefind_1.RB_SEQ_BINDING_TAG, this.Owner.GetActor()), this.upn.SequencePlayer.OnFinished
            .Clear(), t && ControllerHolder_1.ControllerHolder.RollBlockController.IsCurrentIncId(this.Owner
                .IncId) && this.NotifyServerMovementFinish(), this.IsFinishedInternal = !0
    }
}
exports.RbJumpState = RbJumpState;
//# sourceMappingURL=RbJumpState.js.map
