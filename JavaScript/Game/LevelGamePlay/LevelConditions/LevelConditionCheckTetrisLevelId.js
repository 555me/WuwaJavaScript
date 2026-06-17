"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckTetrisLevelId = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckTetrisLevelId extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, i) {
        var r, o;
        return 0 !== e.LimitParams.size && ((r = Number(e.LimitParams.get("Id"))) ? !!(o = UiManager_1.UiManager
                .GetViewByName("TetrisPlayView")) && o?.GetTetrisPlayController()
            ?.GetCurrentConfig()
            ?.Id === r : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 95,
                "LevelConditionCheckTetrisLevelId配置错误！条件的参数不应该为空", ["inConditionInfo.Id", e.Id]), !1))
    }
}
exports.LevelConditionCheckTetrisLevelId = LevelConditionCheckTetrisLevelId;
//# sourceMappingURL=LevelConditionCheckTetrisLevelId.js.map
