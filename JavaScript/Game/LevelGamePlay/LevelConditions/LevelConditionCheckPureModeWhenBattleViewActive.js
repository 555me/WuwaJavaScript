"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LevelConditionCheckPureModeWhenBattleViewActive = void 0;
const ModelManager_1 = require("../../Manager/ModelManager"),
    UiManager_1 = require("../../Ui/UiManager"),
    LevelGeneralBase_1 = require("../LevelGeneralBase");
class LevelConditionCheckPureModeWhenBattleViewActive extends LevelGeneralBase_1.LevelConditionBase {
    Check(e, a) {
        var r = ModelManager_1.ModelManager.BattleUiModel.PureModeData?.IsOpen ?? !1,
            n = UiManager_1.UiManager.IsViewShow("BattleView");
        return r && n
    }
}
exports.LevelConditionCheckPureModeWhenBattleViewActive = LevelConditionCheckPureModeWhenBattleViewActive;
//# sourceMappingURL=LevelConditionCheckPureModeWhenBattleViewActive.js.map
