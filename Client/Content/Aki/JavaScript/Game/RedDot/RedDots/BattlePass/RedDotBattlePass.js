"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RedDotBattlePass = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RedDotBase_1 = require("../../RedDotBase");
class RedDotBattlePass extends RedDotBase_1.RedDotBase {
    OnGetParentName() {
        return "BattleViewMenu"
    }
    OnCheck() {
        return ModelManager_1.ModelManager.BattlePassModel.GetInTimeRange()
    }
    GetActiveEvents() {
        return [EventDefine_1.EEventName.UpdateBattlePassTaskEvent]
    }
    GetDisActiveEvents() {
        return [EventDefine_1.EEventName.OnBattlePassExpireEvent]
    }
}
exports.RedDotBattlePass = RedDotBattlePass;
//# sourceMappingURL=RedDotBattlePass.js.map