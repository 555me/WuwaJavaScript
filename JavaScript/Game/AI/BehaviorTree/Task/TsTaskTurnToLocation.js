"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../Core/Common/Log"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    Global_1 = require("../../../Global"),
    GlobalData_1 = require("../../../GlobalData"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    TsTaskAbortImmediatelyBase_1 = require("./TsTaskAbortImmediatelyBase"),
    CURRENT_PLAYER = "_currentPlayer";
class TsTaskTurnToLocation extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.LocationKey = "", this.DirectionKey = "", this.Continuously = !1, this
            .TurnSpeed = 0, this.IsInitTsVariables = !1, this.TsLocationKey = "", this.TsDirectionKey = "", this
            .TsTurnSpeed = 0, this.TsContinuously = !1, this.TmpVector = void 0, this.TmpVector2 = void 0, this
            .TmpVector3 = void 0, this.TmpRotator = void 0, this.TmpRotator2 = void 0
    }
    Constructor() {
        super.Constructor(), this.IsInitTsVariables = !1, this.TsLocationKey = "", this.TsDirectionKey = "",
            this.TsTurnSpeed = 0, this.TsContinuously = !1, this.TmpVector = void 0, this.TmpVector2 = void 0,
            this.TmpVector3 = void 0, this.TmpRotator = void 0, this.TmpRotator2 = void 0
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsLocationKey = this.LocationKey, this.TsDirectionKey = this.DirectionKey, this.TsTurnSpeed =
            this.TurnSpeed, this.TsContinuously = this.Continuously, this.TmpVector = Vector_1.Vector
            .Create(), this.TmpVector2 = Vector_1.Vector.Create(), this.TmpVector3 = Vector_1.Vector
            .Create(), this.TmpRotator = Rotator_1.Rotator.Create(), this.TmpRotator2 = Rotator_1.Rotator
            .Create())
    }
    ReceiveTickAI(t, s, i) {
        this.InitTsVariables();
        var h, o, r = t.AiController;
        r?.CharActorComp ? (h = r.CharActorComp, this.TsLocationKey && (this.TsLocationKey === CURRENT_PLAYER ?
                (o = Global_1.Global.BaseCharacter?.CharacterActorComponent?.ActorLocationProxy) && this
                .TmpVector3.DeepCopy(o) : (o = ControllerHolder_1.ControllerHolder.BlackboardController
                    .GetVectorValueByEntity(r.CharAiDesignComp.Entity.Id, this.TsLocationKey)) && this
                .TmpVector3.DeepCopy(o), this.TmpVector3.IsNearlyZero() || this.TmpVector3.SubtractionEqual(
                    h.ActorLocationProxy)), this.TsDirectionKey && (o = ControllerHolder_1.ControllerHolder
                .BlackboardController.GetVectorValueByEntity(r.CharAiDesignComp.Entity.Id, this
                    .TsDirectionKey)) && this.TmpVector3.DeepCopy(o), this.TmpVector2.DeepCopy(h
                .ActorGravityDirectProxy), this.TmpVector2.UnaryNegation(this.TmpVector2), Vector_1.Vector
            .VectorPlaneProject(this.TmpVector3, this.TmpVector2, this.TmpVector), this.TmpVector
            .IsNearlyZero() ? this.FinishExecute(!0) : (this.TmpVector.Normalize(), MathUtils_1.MathUtils
                .LookRotationForwardFirst(this.TmpVector, this.TmpVector2, this.TmpRotator), this
                .TsContinuously ? (MathUtils_1.MathUtils.RotatorInterpConstantTo(h.ActorRotationProxy, this
                        .TmpRotator, i, this.TsTurnSpeed, this.TmpRotator2), h.SetActorRotation(this
                        .TmpRotator2.ToUeRotator(), "TsTaskTurnToLocation", !1), h.ActorRotationProxy
                    .Equals2(this.TmpRotator) && this.FinishExecute(!0)) : (h.SetActorRotation(this
                    .TmpRotator.ToUeRotator(), "TsTaskTurnToLocation", !1), this.FinishExecute(!0)))) : (
            Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type", t
                .GetClass()
                .GetName()
            ]), this.FinishExecute(!1))
    }
}
exports.default = TsTaskTurnToLocation;
//# sourceMappingURL=TsTaskTurnToLocation.js.map
