"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookItemTabItem = exports.DangoBrawlHandBookItemTabData = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
ALL_ICON_PATH = "T_DangoBrawl_HandBook_All";
ALL_NAME = "Text_FilterTextAll_Text";
class DangoBrawlHandBookItemTabData
{
    constructor()
    {
        this.ItemType = DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All;
        this.IsShowLine = !0;
        this.HasNew = !1
    }
}
exports.DangoBrawlHandBookItemTabData = DangoBrawlHandBookItemTabData;
class DangoBrawlHandBookItemTabItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.gke = () => 1 !== this.GetExtendToggle(4)?.GetToggleState();
        this.N8e = t =>
        {
            this.Pe && this.OnClickToggleBack?.(this.GridIndex; this.Pe)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIExtendToggle]];
        this.BtnBindInfo = [[4;
this.N8e]]
    }
    OnStart()
    {
        var t = this.GetExtendToggle(4);
        t?.CanExecuteChange.Unbind(), t?.CanExecuteChange.Bind(this.gke);
        this.EUt(!1, !1)
    }
    Refresh(t)
    {
        var e;
        (this.Pe = t).ItemType === DangoBrawlDefine_1.EDangoBrawlHandBookItemType.All ? (this.SetTextureByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(ALL_ICON_PATH); this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), ALL_NAME)) : (e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemTypeConfigById(t.ItemType)) && (this.SetTextureByPath(e.Icon; this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Name));
        this.GetSprite(2)?.SetUIActive(t.IsShowLine);
        this.SetRedDotVisible(t.HasNew)
    }
    OnSelected(t)
    {
        this.EUt(!0, t)
    }
    OnDeselected(t)
    {
        this.EUt(!1, t)
    }
    EUt(t, e)
    {
        this.GetExtendToggle(4)?.SetToggleStateForce(t ? 1 : 0, e)
    }
    SetRedDotVisible(t)
    {
        this.GetItem(3)?.SetUIActive(t)
    }
}
exports.DangoBrawlHandBookItemTabItem = DangoBrawlHandBookItemTabItem;
//# sourceMappingURL=DangoBrawlHandBookItemTabItem.js.map
