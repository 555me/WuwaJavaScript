"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BossPilingScoreTabItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    BossPilingDefine_1 = require("../../BossPilingDefine");
class BossPilingScoreTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIText]
        ]
    }
    Refresh(i, e, s) {
        this.GetSprite(0)
            ?.SetUIActive(!i.IsAchieve), this.GetSprite(1)
            ?.SetUIActive(i.IsAchieve);
        var t = BossPilingDefine_1.BossPilingScoreTexMap.get(i.Quality),
            t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t),
            t = (this.SetSpriteByPath(t, this.GetSprite(2), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this
                    .GetText(3), "BossPilingActivity_DungeonDetail04", i.BossHp), this.GetText(3)
                .changeColor);
        this.GetText(3)
            .SetChangeColor(i.IsAchieve, t)
    }
}
exports.BossPilingScoreTabItem = BossPilingScoreTabItem;
//# sourceMappingURL=BossPilingScoreTabItem.js.map
