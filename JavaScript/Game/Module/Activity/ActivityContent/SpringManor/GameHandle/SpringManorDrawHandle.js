"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorDrawHandle = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager");
class SpringManorDrawHandle {
    GetCurrentProgress() {
        var e = ModelManager_1.ModelManager.SpringManorModel?.ActivityData?.Id;
        if (!e) return 0;
        let r = 0;
        return ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(e, 0)
            ?.BookItemIds.forEach(e => {
                2 === ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetBookItemStateById(e) && r++
            }), ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(e, 1)
            ?.BookItemIds.forEach(e => {
                2 === ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetBookItemStateById(e) && r++
            }), r
    }
    GetTotalProgress() {
        var e = ModelManager_1.ModelManager.SpringManorModel?.ActivityData?.Id;
        return e ? (ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureByActivityAndType(e, 0)
            ?.BookItemIds.length ?? 0) + (ConfigManager_1.ConfigManager.SpringManorConfig
            ?.GetSpringManorBrochureByActivityAndType(e, 1)
            ?.BookItemIds.length ?? 0) : 0
    }
    EnterGame() {
        UiManager_1.UiManager.OpenView("Spring26AlbumView", {
            OpenTab: 0
        })
    }
    GetRedDotName() {
        return "SpringManorAlbumReward"
    }
}
exports.SpringManorDrawHandle = SpringManorDrawHandle;
//# sourceMappingURL=SpringManorDrawHandle.js.map
