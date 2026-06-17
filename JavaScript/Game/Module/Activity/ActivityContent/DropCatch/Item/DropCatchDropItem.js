"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchDropItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class DropCatchDropItem extends GridProxyAbstract_1.GridProxyAbstract {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UISprite],
            [3, UE.UIText],
            [4, UE.UIText]
        ]
    }
    Refresh(e, t, r) {
        e = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchDropItemById(e);
        e && (this.GetItem(0)
            ?.SetUIActive(r % 2 == 0), this.SetSpriteByPath(e.Icon, this.GetSprite(2), !1), r = 1 === e
            .EffectType, r = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(r ?
                "SP_GoldCatchItemBgRed" : "SP_GoldCatchItemBgGreen"), this.SetSpriteByPath(r, this
                .GetSprite(1), !1), this.GetText(3)
            .ShowTextNew(e.Name), this.GetText(4)
            .ShowTextNew(e.Desc))
    }
}
exports.DropCatchDropItem = DropCatchDropItem;
//# sourceMappingURL=DropCatchDropItem.js.map
