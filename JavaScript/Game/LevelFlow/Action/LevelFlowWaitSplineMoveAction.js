"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowWaitSplineMoveAction = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    ColorUtils_1 = require("../../Utils/ColorUtils"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase"),
    extent = Vector_1.Vector.Create(30, 300, 500);
class LevelFlowWaitSplineMoveAction extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.E0 = 0, this.Htn = 0, this.sCm = 0, this.aCm = void 0, this.n$t = void 0, this
            .Vnr = void 0
    }
    Init(e, t, i) {
        if (this.E0 = e, this.Htn = t, this.sCm = i, ModelManager_1.ModelManager.LevelFlowModel.IsDebug) {
            if (this.Vnr = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(t, e, 1), !this
                .Vnr) return Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "[LevelFlowWaitSplineMoveAction] 行为传入的路径未找到", ["PbDataId", this.Htn]), this;
            i = this.Vnr.D_GetLocationAtSplineInputKey(this.sCm, 1), t = this.Vnr.GetRotationAtSplineInputKey(
                this.sCm, 1);
            UE.KismetSystemLibrary.D_DrawDebugBox(GlobalData_1.GlobalData.World, i, extent.ToUeVector(),
                ColorUtils_1.ColorUtils.LinearGreen, t, 1e3, 10)
        }
        return this
    }
    OnExecute() {
        var e;
        this.Vnr = ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(this.Htn, this.E0, 1),
            this.Vnr ? (e = ModelManager_1.ModelManager.CreatureModel.GetEntityById(this.E0)) && e.Entity ? (
                this.aCm = e.Entity.GetComponent(120), this.aCm ? (this.n$t = e.Entity.GetComponent(1), this
                    .n$t ? this.hCm() : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                            "[LevelFlowWaitSplineMoveAction] 行为传入的实体未找到基础组件", ["PbDataId", this.E0]), this
                        .FinishExecute(!1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                        "[LevelFlowWaitSplineMoveAction] 行为传入的实体未找到路径移动组件", ["PbDataId", this.E0]), this
                    .FinishExecute(!1))) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                    "[LevelFlowWaitSplineMoveAction] 行为传入的实体未找到", ["PbDataId", this.E0]), this.FinishExecute(!
                1)) : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelFlow", 58,
                "[LevelFlowWaitSplineMoveAction] 行为传入的路径未找到", ["PbDataId", this.Htn]), this.FinishExecute(!
                1))
    }
    OnTick(e) {
        this.hCm()
    }
    hCm() {
        this.aCm && this.n$t && this.Vnr ? this.Vnr.D_FindInputKeyClosestToWorldLocationInGravity(this.n$t
                .ActorLocationProxy.ToUeVector(), this.n$t.ActorGravityDirectProxy.ToUeVectorOld(), 1e5) >= this
            .sCm && this.FinishExecute(!0) : this.FinishExecute(!1)
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["EntityId", this.E0], ["SplineId", this.Htn], ["TimeKey", this.sCm])
    }
}
exports.LevelFlowWaitSplineMoveAction = LevelFlowWaitSplineMoveAction;
//# sourceMappingURL=LevelFlowWaitSplineMoveAction.js.map
