"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CyberPunkTaskTabItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    RedDotController_1 = require("../../../../../RedDot/RedDotController"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract");
class CyberPunkTaskTabItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.bD = 0, this.OnTabClickCallback = void 0, this.l6c = t => {
            1 === t && this.OnTabClickCallback?.(this.bD, this)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UISprite],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.l6c]
        ]
    }
    Refresh(t, e, i) {
        this.bD = t.TabId, this.GetItem(3)
            ?.SetUIActive(e), this.GetExtendToggle(0)
            ?.SetToggleStateForce(e ? 1 : 0), this.GetText(2)
            ?.SetText(t.TabName), this.K8e()
    }
    K8e() {
        var t = this.GetItem(4);
        t && RedDotController_1.RedDotController.BindRedDot("RedDotCyberPunkTaskTab", t, void 0, this.bD)
    }
    Ovt() {
        var t = this.GetItem(4);
        t && RedDotController_1.RedDotController.UnBindGivenUi("RedDotCyberPunkTaskTab", t, this.bD)
    }
    OnBeforeDestroy() {
        this.Ovt()
    }
    SetRedDotVisible(t) {
        this.GetItem(4)
            ?.SetUIActive(t)
    }
    SetSelected(t, e = !1) {
        this.GetItem(3)
            ?.SetUIActive(t), this.GetExtendToggle(0)
            ?.SetToggleStateForce(t ? 1 : 0), e && this.OnTabClickCallback?.(this.bD, this)
    }
    GetTabId() {
        return this.bD
    }
    SetTabIconByTabId(t) {
        t = "SP_TogTabBg" + t, t = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(t);
        t && this.SetSpriteByPath(t, this.GetSprite(1), !1)
    }
}
exports.CyberPunkTaskTabItem = CyberPunkTaskTabItem;
//# sourceMappingURL=CyberPunkTaskTabItem.js.map
