"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorBrochureHandle = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager");
class SpringManorBrochureHandle {
    GetCurrentProgress() {
        var r = ModelManager_1.ModelManager.SpringManorModel?.ActivityData?.Id;
        if (!r) return 0;
        let e = 0;
        return ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(r, 2)
            ?.BookItemIds.forEach(r => {
                2 === ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetBookItemStateById(r) && e++
            }), e
    }
    GetTotalProgress() {
        var r = ModelManager_1.ModelManager.SpringManorModel?.ActivityData?.Id;
        return r ? ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(r, 2)
            ?.BookItemIds.length ?? 0 : 0
    }
    EnterGame() {
        UiManager_1.UiManager.OpenView("Spring26BrochureView")
    }
    GetRedDotName() {
        return "SpringManorBrochureReward"
    }
}
exports.SpringManorBrochureHandle = SpringManorBrochureHandle;
//# sourceMappingURL=SpringManorBrochureHandle.js.map
