"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikePopularEntryTypeItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class RoguelikePopularEntryTypeItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(2)
            .SetUIActive(!1)
    }
    Refresh(e, r, t) {
        var e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryTypeConfig(e),
            i = this.GetTexture(1);
        this.SetTextureByPath(e.Icon, i)
    }
}
exports.RoguelikePopularEntryTypeItem = RoguelikePopularEntryTypeItem;
//# sourceMappingURL=RoguelikePopularEntryTypeItem.js.map
