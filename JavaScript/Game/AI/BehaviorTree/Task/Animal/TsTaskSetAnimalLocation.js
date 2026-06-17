"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const Log_1 = require("../../../../../Core/Common/Log"),
    Vector_1 = require("../../../../../Core/Utils/Math/Vector"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    TraceElementCommon_1 = require("../../../../../Core/Utils/TraceElementCommon"),
    GlobalData_1 = require("../../../../GlobalData"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    GravityUtils_1 = require("../../../../Utils/GravityUtils"),
    TsTaskAbortImmediatelyBase_1 = require("../TsTaskAbortImmediatelyBase");
class TsTaskSetAnimalLocation extends TsTaskAbortImmediatelyBase_1.default {
    constructor() {
        super(...arguments), this.BlackboardKey = "", this.IsInitTsVariables = !1, this.TsBlackboardKey = "",
            this.TmpVector = void 0
    }
    Constructor() {
        super.Constructor(), this.IsInitTsVariables = !1, this.TsBlackboardKey = "", this.TmpVector = void 0
    }
    InitTsVariables() {
        this.IsInitTsVariables && !GlobalData_1.GlobalData.IsPlayInEditor || (this.IsInitTsVariables = !0, this
            .TsBlackboardKey = this.BlackboardKey, this.TmpVector = Vector_1.Vector.Create())
    }
    ReceiveExecuteAI(e, t) {
        this.InitTsVariables();
        var i = e.AiController;
        if (i) {
            if ((i = i.CharActorComp)
                ?.Valid) {
                var r = i.Entity.Id;
                if (this.TsBlackboardKey) {
                    r = ControllerHolder_1.ControllerHolder.BlackboardController.GetVectorValueByEntity(r, this
                        .TsBlackboardKey);
                    if (!r) return Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 42,
                        "不存在BlackboardKey", ["Key", this.TsBlackboardKey]), void this.FinishExecute(!1);
                    this.TmpVector.Set(r.X, r.Y, r.Z);
                    r = this.DetectFloor(i, this.TmpVector);
                    if (r) return TraceElementCommon_1.TraceElementCommon.GetHitLocation(r, 0, this.TmpVector),
                        i.SetActorLocation(this.TmpVector.ToUeVector(), "TsTaskSetAnimalLocation", !1),
                        void this.FinishExecute(!0)
                }
            }
        } else Log_1.Log.CheckError() && Log_1.Log.Error("BehaviorTree", 6, "错误的Controller类型", ["Type", e
            .GetClass()
            .GetName()
        ]);
        this.FinishExecute(!1)
    }
    DetectFloor(e, t) {
        var i = ModelManager_1.ModelManager.TraceElementModel.GetActorTrace(),
            r = (i.WorldContextObject = e.Actor, i.Radius = e.ScaledRadius, 2 * e.ScaledHalfHeight);
        MathUtils_1.MathUtils.CommonTempVector.DeepCopy(t), GravityUtils_1.GravityUtils.AddZnInGravityForActor(
                e, MathUtils_1.MathUtils.CommonTempVector, r), TraceElementCommon_1.TraceElementCommon
            .SetStartLocation(i, MathUtils_1.MathUtils.CommonTempVector), MathUtils_1.MathUtils.CommonTempVector
            .DeepCopy(t), GravityUtils_1.GravityUtils.AddZnInGravityForActor(e, MathUtils_1.MathUtils
                .CommonTempVector, -1 * r), TraceElementCommon_1.TraceElementCommon.SetEndLocation(i,
                MathUtils_1.MathUtils.CommonTempVector), i.ActorsToIgnore.Empty();
        for (const o of ModelManager_1.ModelManager.WorldModel.ActorsToIgnoreSet) i.ActorsToIgnore.Add(o);
        return TraceElementCommon_1.TraceElementCommon.ShapeTrace(e.Actor.CapsuleComponent, i,
            "TsTaskSetAnimalLocation", "TsTaskSetAnimalLocation") ? i.HitResult : void 0
    }
}
exports.default = TsTaskSetAnimalLocation;
//# sourceMappingURL=TsTaskSetAnimalLocation.js.map
