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
        super(...arguments), this.bap = void 0, this.wUp = !1, this.PUp = 0, this.AUp = () => {
            PayShopUtil_1.PayShopUtil.OpenItemPreview(ConfigManager_1.ConfigManager.InventoryConfig
                .GetItemDataTypeByConfigId(this.PUp), this.PUp)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    OnStart() {
        this.UUp()
    }
    SetCheckButtonVisible(e) {
        this.wUp = e, this.UUp()
    }
    RefreshCheckButtonVisibility(e) {
        this.PUp = e;
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e);
        this.SetCheckButtonVisible(PayShopDefine_1.payShopNeedCheckBtnItemTypeSet.has(e))
    }
    UUp() {
        var e;
        this.wUp ? (e = this.GetItem(0)
                ?.GetOwner())
            ?.IsValid() && (this.bap ? this.GetItem(0)
                ?.SetUIActive(!0) : (this.bap = new PayShopCheckBtnItem_1.PayShopCheckBtnItem, this.bap
                    .CreateByActorAsync(e)
                    .then(() => {
                        this.bap.SetCallback(this.AUp), this.GetItem(0)
                            ?.SetUIActive(this.wUp)
                    }))) : this.GetItem(0)
            ?.SetUIActive(!1)
    }
}
exports.CumulativePayShopContentPanel = CumulativePayShopContentPanel;
//# sourceMappingURL=CumulativePayshopContentPanel.js.map
