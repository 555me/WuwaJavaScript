"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowVehicleMoveWithPathLine = void 0;
const UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    Macro_1 = require("../../../Core/Preprocessor/Macro"),
    MathCommon_1 = require("../../../Core/Utils/Math/MathCommon"),
    Global_1 = require("../../Global"),
    GlobalData_1 = require("../../GlobalData"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowVehicleMoveWithPathLine extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.Jh = void 0, this.OPt = void 0
    }
    Init(e) {
        return this.OPt = e, this
    }
    OnExecute() {
        if (this.OPt) switch (this.OPt.TargetVehicle.Type) {
            case "Current":
                this.Jh = this.guc(), this.Cuc();
                break;
            case "Appointed":
                this.CreateWaitEntityTask(this.OPt.TargetVehicle.VehicleId);
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "不支持的目标类型", ["Type", this.OPt
                    .TargetVehicle.Type
                ])
        } else this.FinishExecute(!1)
    }
    ExecuteWhenEntitiesReady() {
        this.puc(this.OPt.TargetVehicle), this.Cuc()
    }
    puc(e) {
        switch (e.Type) {
            case "Current":
                this.Jh = this.guc();
                break;
            case "Appointed":
                this.Jh = ModelManager_1.ModelManager.CreatureModel.GetEntityById(e.VehicleId)
                    ?.Entity;
                break;
            default:
                Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "不支持的目标类型", ["Type", e.Type])
        }
    }
    guc() {
        if (Global_1.Global.BaseCharacter) return Global_1.Global.BaseCharacter.CharacterActorComponent.Entity
            .GetComponent(246)
            ?.VehicleEntity;
        Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "获取玩家载具失败，找不到全局玩家角色")
    }
    Cuc() {
        if (this.Jh) {
            switch (this.OPt.ControlType.Type) {
                case "EnterPathMoving":
                    var e = this.OPt.SplineEntityId,
                        t = this.Jh.GetComponent(122);
                    t?.SetExtraMoveParams(this.OPt.ControlType.ControlParams), t?.StartSplineMove(e, this.OPt
                        .ControlType.Pattern), ModelManager_1.ModelManager.LevelFlowModel.IsDebug && (t =
                        ModelManager_1.ModelManager.GameSplineModel.LoadAndGetSplineComponent(e, this.Jh.Id,
                            1), this.OPm(t, this.OPt.ControlType.Pattern.MaxOffsetDistance ?? 0));
                    break;
                case "ExitPathMoving":
                    e = this.OPt.SplineEntityId, t = this.Jh.GetComponent(122);
                    t?.ResetExtraMoveParams(), t?.EndSplineMove(e)
            }
            this.FinishExecute(!0)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("LevelEvent", 50, "设置载具控制状态失败，无法找到目标实体"), this
            .FinishExecute(!1)
    }
    LogExecuteInfo() {
        Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 58, "执行行为", ["ActionId", this.ActionId], [
            "ActionName", this.constructor.name
        ], ["ControlType", this.OPt.ControlType.Type], ["SplineEntityId", this.OPt.SplineEntityId])
    }
    OPm(t, i) {
        var o = t.GetSplineLength();
        for (let e = 0; e <= o; e += 100) {
            var a = t?.D_GetLocationAtDistanceAlongSpline(e, 1),
                s = t?.D_GetDirectionAtDistanceAlongSpline(e, 1),
                r = (s.Normalize(MathCommon_1.MathCommon.SmallNumber), a),
                a = a.op_Addition(s.op_Multiply(100));
            UE.KismetSystemLibrary.D_DrawDebugCylinder(GlobalData_1.GlobalData.World, r, a, i, 16, new UE
                .LinearColor(0, 1, 0, 1), 60, 1)
        }
    }
}
exports.LevelFlowVehicleMoveWithPathLine = LevelFlowVehicleMoveWithPathLine;
//# sourceMappingURL=LevelFlowVehicleMoveWithPathLine.js.map
