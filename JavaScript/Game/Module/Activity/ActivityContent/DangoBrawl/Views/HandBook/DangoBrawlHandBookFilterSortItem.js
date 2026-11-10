"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookFilterSortItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
class DangoBrawlHandBookFilterSortItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.fzS = [];
        this.CzS = () =>
        {
            var t = new DangoBrawlHandBookFilterSortSelectItem;
            return t.OnClickSortSelect = this.pzS;
            t.IsSelectedCheck = this.vzS, t
        };
        this.vzS = t => this.fzS.includes(t);
        this.pzS = t =>
        {
            var e = this.fzS.indexOf(t);
            0 <= e ? this.fzS.splice(e, 1) : this.fzS.push(t);
            this.OnClickSortList?.(this.fzS)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIGridLayout], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIExtendToggle], [5, UE.UIExtendToggle]]
    }
    OnStart()
    {
        this.yzS = new GenericLayout_1.GenericLayout(this.GetGridLayout(0); this.CzS);
        this.SzS()
    }
    SetSelectedIds(t)
    {
        this.fzS.length = 0;
        this.fzS.push(...t);
        this.SzS()
    }
    ResetSelection()
    {
        this.fzS.length = 0;
        this.SzS()
    }
    GetSelectedIds()
    {
        return this.fzS
    }
    SzS()
    {
        this.yzS?.RefreshByData(ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigList().map(t => t.Id))
    }
}
exports.DangoBrawlHandBookFilterSortItem = DangoBrawlHandBookFilterSortItem;
class DangoBrawlHandBookFilterSortSelectItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.ETt = -1;
        this.N8e = t => this.OnClickSortSelect?.(this.ETt)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIExtendToggle], [2, UE.UITexture], [3, UE.UISprite]];
        this.BtnBindInfo = [[1;
this.N8e]]
    }
    Refresh(t)
    {
        this.ETt = t;
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigById(t);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.Name); this.SetTextureByPath(e.Icon; this.GetTexture(2)));
        this.GetExtendToggle(1)?.SetToggleStateForce(this.IsSelectedCheck?.(t) ? 1 : 0, !1)
    }
}
//# sourceMappingURL=DangoBrawlHandBookFilterSortItem.js.map
