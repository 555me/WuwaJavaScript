"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlViewCost = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlViewCost extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Mne = DangoBrawlDefine_1.DangoBrawlConst.UnvalidId;
        this.l4i = DangoBrawlDefine_1.EDangoBrawlItemType.Bag
    }
    get bYS()
    {
        return this.GetText(1)
    }
    get DYS()
    {
        return this.GetSprite(0)
    }
    get AYS()
    {
        return this.GetSprite(2)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite], [1, UE.UIText], [2, UE.UISprite]]
    }
    BindData(e)
    {
        this.Mne = e;
        this.l4i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemConfigTypeById(this.Mne);
        this.RefreshView()
    }
    RefreshView()
    {
        this.Mne <= 0 || this.l4i !== DangoBrawlDefine_1.EDangoBrawlItemType.Weapon ? this.SetUiActive(!1) : (this.ykv(); this.SetUiActive(!0))
    }
    RefreshOverLimitView(e)
    {
        this.bYS?.SetFontOutlineColor(UE.Color.FromHex(e ? "#822631" : "#155F8E"));
        this.DYS?.SetUIActive(!e);
        this.AYS?.SetUIActive(e)
    }
    ykv()
    {
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.Mne);
        void 0 !== e && this.bYS?.SetText(e.Cost.toString())
    }
}
exports.DangoBrawlViewCost = DangoBrawlViewCost;
//# sourceMappingURL=DangoBrawlViewCost.js.map
