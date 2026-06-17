"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckTetrisScore = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckTetrisScore extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, r) {
        var o, i;
        return 0 !== e.LimitParams.size && ((o = Number(e.LimitParams.get("Score"))) ? !!(i = UiManager_1
                .UiManager.GetViewByName("TetrisPlayView")) && o <= i?.GetTetrisPlayController()
            ?.GetCurrentScore() : (Log_1.Log.CheckError() && Log_1.Log.Error("LevelCondition", 95,
                "LevelConditionCheckTetrisLevelId配置错误！条件的参数不应该为空", ["inConditionInfo.Id", e.Id]), !1))
    }
}
exports.LevelConditionCheckTetrisScore = LevelConditionCheckTetrisScore;
//# sourceMappingURL=LevelConditionCheckTetrisScore.js.map
