"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchRoleInfoItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    DropCatchRoleBarItem_1 = require("./DropCatchRoleBarItem"),
    MAX_ROLE_INFO_VALUE = 5;
class DropCatchRoleInfoItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.XiC = void 0, this.YiC = () => {
            return new DropCatchRoleBarItem_1.DropCatchRoleBarItem
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIText],
            [2, UE.UIGridLayout],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.XiC = new GenericLayout_1.GenericLayout(this.GetGridLayout(2), this.YiC)
    }
    Refresh(r, e, t) {
        var a = [];
        for (let e = 0; e < MAX_ROLE_INFO_VALUE; e++) e < r && a.push(e);
        let o = void 0,
            i = void 0;
        switch (t) {
            case 0:
                o = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("SP_GoldCatchIconSpeed"),
                    i = "CoinCatch_Character_Speed";
                break;
            case 1:
                o = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("SP_GoldCatchIconRange"),
                    i = "CoinCatch_Character_Range";
                break;
            case 2:
                o = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath("SP_GoldCatchIconCharge"),
                    i = "CoinCatch_Character_Energy"
        }
        o && this.SetSpriteByPath(o, this.GetSprite(0), !1), i && this.GetText(1)
            ?.ShowTextNew(i), this.XiC?.RefreshByData(a)
    }
}
exports.DropCatchRoleInfoItem = DropCatchRoleInfoItem;
//# sourceMappingURL=DropCatchRoleInfoItem.js.map
