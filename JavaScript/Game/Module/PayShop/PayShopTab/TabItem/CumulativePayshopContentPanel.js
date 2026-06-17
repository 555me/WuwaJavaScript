"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CumulativePayShopContentPanel = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
PayShopDefine_1 = require("../../PayShopDefine");
PayShopUtil_1 = require("../../PayShopUtil");
PayShopCheckBtnItem_1 = require("./PayShopCheckBtnItem");
class CumulativePayShopContentPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.bap = void 0;
        this.Sbp = !1;
        this.Mbp = 0;
        this.Ebp = () =>
        {

            PayShopUtil_1.PayShopUtil.OpenItemPreview(ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(this.Mbp); this.Mbp)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem]]
    }
    OnStart()
    {

        this.Ibp()
    }
    SetCheckButtonVisible(e)
    {

        this.Sbp = e;
        this.Ibp()
    }
    RefreshCheckButtonVisibility(e)
    {

        this.Mbp = e;
        e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemDataTypeByConfigId(e);
        this.SetCheckButtonVisible(PayShopDefine_1.payShopNeedCheckBtnItemTypeSet.has(e))
    }
    Ibp()
    {

        var e;
        this.Sbp ? (e = this.GetItem(0)?.GetOwner())?.IsValid() && (this.bap ? this.GetItem(0)?.SetUIActive(!0) : (this.bap = new PayShopCheckBtnItem_1.PayShopCheckBtnItem; this.bap.CreateByActorAsync(e).then(() =>
        {

            this.bap.SetCallback(this.Ebp);
            this.GetItem(0)?.SetUIActive(this.Sbp)
        }))) : this.GetItem(0)?.SetUIActive(!1)
    }
}
exports.CumulativePayShopContentPanel = CumulativePayShopContentPanel;
//# sourceMappingURL=CumulativePayshopContentPanel.js.map
