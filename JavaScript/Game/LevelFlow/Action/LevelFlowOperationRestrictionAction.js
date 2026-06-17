"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelFlowOperationRestrictionAction = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    OperationRestrictUtils_1 = require("../../LevelGamePlay/OperationRestrict/OperationRestrictUtils"),
    LevelFlowActionBase_1 = require("./LevelFlowActionBase");
class LevelFlowOperationRestrictionAction extends LevelFlowActionBase_1.LevelFlowActionBase {
    constructor() {
        super(...arguments), this.vXd = void 0
    }
    Init(e) {
        return this.vXd = e, this
    }
    OnExecute() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ForceReleaseInput,
                "Set Player Operation Action"), Log_1.Log.CheckInfo() && Log_1.Log.Info("LevelFlow", 5,
                "关卡事件-设置玩家操作限制", ["配置param:", this.vXd]), OperationRestrictUtils_1.OperationRestrictUtils
            .SetOperationRestrictByOption(this.vXd), this.FinishExecute(!0)
    }
}
exports.LevelFlowOperationRestrictionAction = LevelFlowOperationRestrictionAction;
//# sourceMappingURL=LevelFlowOperationRestrictionAction.js.map
