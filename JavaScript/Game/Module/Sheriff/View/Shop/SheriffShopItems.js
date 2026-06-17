"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffShopMenuItem = exports.SheriffShopItem = void 0;
const UE = require("ue"),
    PayShopItem_1 = require("../../../PayShop/PayShopTab/TabItem/PayShopItem"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    SheriffDefine_1 = require("../../SheriffDefine");
class SheriffShopItem extends PayShopItem_1.PayShopItem {
    OnStart() {
        super.OnStart(), this.SetRedDotState(!1)
    }
}
exports.SheriffShopItem = SheriffShopItem;
class SheriffShopMenuItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Level = 0, this.G6m = void 0, this.F6m = e => {
            1 === e && this.G6m?.(this.Level)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.F6m]
        ]
    }
    Refresh(e) {
        this.Level = e, this.GetText(1)
            .ShowTextNew(SheriffDefine_1.sheriffShopTabMenuName[this.Level] ?? "")
    }
    SetOnClickToggleItem(e) {
        this.G6m = e
    }
    SetDeselect() {
        this.GetExtendToggle(0)
            .SetToggleState(0)
    }
    SetSelect() {
        this.GetExtendToggle(0)
            .SetToggleState(1)
    }
}
exports.SheriffShopMenuItem = SheriffShopMenuItem;
//# sourceMappingURL=SheriffShopItems.js.map
