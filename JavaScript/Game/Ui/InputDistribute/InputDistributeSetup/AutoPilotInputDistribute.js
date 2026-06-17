"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AutoPilotInputDistribute = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    InputDistributeDefine_1 = require("../InputDistributeDefine"),
    InputDistributeSetup_1 = require("./InputDistributeSetup");
class AutoPilotInputDistribute extends InputDistributeSetup_1.InputDistributeSetup {
    constructor() {
        super(...arguments), this.cvg = []
    }
    OnRefresh() {
        return !!ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() && (ModelManager_1.ModelManager
            .AutoPilotModel?.GetIsInMovieMode() ? (this.cvg.length = 0, this.cvg.push(
                    InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag), this.cvg.push(
                    InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInput
                    .VehicleMusicInputTag), this.SetInputDistributeTags(this.cvg), Log_1.Log.CheckInfo() &&
                Log_1.Log.Info("Input", 87, "[InputDistribute] 自动巡航电影模式下允许的输入", ["tagNames", this.cvg])) : (
                this.cvg.length = 0, this.cvg.push(InputDistributeDefine_1.inputDistributeTagDefine
                    .UiInputRootTag), this.cvg.push(InputDistributeDefine_1.inputDistributeTagDefine
                    .FightInputRoot.AxisInput.CameraInputTag), this.cvg.push(InputDistributeDefine_1
                    .inputDistributeTagDefine.FightInputRoot.ActionInput.VehicleMusicInputTag),
                ModelManager_1.ModelManager.AutoPilotModel.IsAllowExitByMove && this.cvg.push(
                    InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.MoveInputTag),
                this.SetInputDistributeTags(this.cvg), Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 87,
                    "[InputDistribute] 自动巡航下允许的输入", ["tagNames", this.cvg])), !0)
    }
}
exports.AutoPilotInputDistribute = AutoPilotInputDistribute;
//# sourceMappingURL=AutoPilotInputDistribute.js.map
