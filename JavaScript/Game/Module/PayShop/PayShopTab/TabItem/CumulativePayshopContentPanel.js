"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CumulativePayShopContentPanel = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    PayShopDefine_1 = require("../../PayShopDefine"),
    PayShopUtil_1 = require("../../PayShopUtil"),
    PayShopCheckBtnItem_1 = require("./PayShopCheckBtnItem");
class CumulativePayShopContentPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.mZC = void 0, this.Aup = !1, this.Uup = 0, this.Dup = () => {
            PayShopUtil_1.PayShopUtil.OpenItemPreview(ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.Uup), this.Uup)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        this.xup()
    }
    SetCheckButtonVisible(e) {
        this.Aup = e, this.xup()
    }
    RefreshCheckButtonVisibility(e) {
        this.Uup = e;
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e);
        this.SetCheckButtonVisible(PayShopDefine_1.payShopNeedCheckBtnItemTypeSet.has(e))
    }
    xup() {
        var e;
        this.Aup ? (e = this.GetItem(0)?.GetOwner())?.IsValid() && (this.mZC ? this.GetItem(0)?.SetUIActive(!0) : (this.mZC = new PayShopCheckBtnItem_1.PayShopCheckBtnItem, this.mZC.CreateByActorAsync(e).then(() => {
            this.mZC.SetCallback(this.Dup), this.GetItem(0)?.SetUIActive(this.Aup)
        }))) : this.GetItem(0)?.SetUIActive(!1)
    }
}
exports.CumulativePayShopContentPanel = CumulativePayShopContentPanel;
//# sourceMappingURL=CumulativePayshopContentPanel.js.map