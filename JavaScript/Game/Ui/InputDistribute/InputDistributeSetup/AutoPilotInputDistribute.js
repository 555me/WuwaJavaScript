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
        super(...arguments), this.uvg = []
    }
    OnRefresh() {
        return !!ModelManager_1.ModelManager.AutoPilotModel?.GetIsInAutoPilot() && (ModelManager_1.ModelManager.AutoPilotModel?.GetIsInMovieMode() ? (this.uvg.length = 0, this.uvg.push(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag), this.uvg.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInput.VehicleMusicInputTag), this.SetInputDistributeTags(this.uvg), Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 87, "[InputDistribute] 自动巡航电影模式下允许的输入", ["tagNames", this.uvg])) : (this.uvg.length = 0, this.uvg.push(InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag), this.uvg.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInputTag), this.uvg.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.ActionInput.VehicleMusicInputTag), ModelManager_1.ModelManager.AutoPilotModel.IsAllowExitByMove && this.uvg.push(InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.MoveInputTag), this.SetInputDistributeTags(this.uvg), Log_1.Log.CheckInfo() && Log_1.Log.Info("Input", 87, "[InputDistribute] 自动巡航下允许的输入", ["tagNames", this.uvg])), !0)
    }
}
exports.AutoPilotInputDistribute = AutoPilotInputDistribute;
//# sourceMappingURL=AutoPilotInputDistribute.js.map