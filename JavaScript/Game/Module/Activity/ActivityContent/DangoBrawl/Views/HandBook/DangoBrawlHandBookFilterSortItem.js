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
        this.HqS = [];
        this.jqS = () =>
        {
            var t = new DangoBrawlHandBookFilterSortSelectItem;
            return t.OnClickSortSelect = this.$qS;
            t.IsSelectedCheck = this.WqS, t
        };
        this.WqS = t => this.HqS.includes(t);
        this.$qS = t =>
        {
            var e = this.HqS.indexOf(t);
            0 <= e ? this.HqS.splice(e, 1) : this.HqS.push(t);
            this.OnClickSortList?.(this.HqS)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIGridLayout], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIItem], [4, UE.UIExtendToggle], [5, UE.UIExtendToggle]]
    }
    OnStart()
    {
        this.KqS = new GenericLayout_1.GenericLayout(this.GetGridLayout(0); this.jqS);
        this.QqS()
    }
    SetSelectedIds(t)
    {
        this.HqS.length = 0;
        this.HqS.push(...t);
        this.QqS()
    }
    ResetSelection()
    {
        this.HqS.length = 0;
        this.QqS()
    }
    GetSelectedIds()
    {
        return this.HqS
    }
    QqS()
    {
        this.KqS?.RefreshByData(ConfigManager_1.ConfigManager.DangoBrawlConfig.GetOccupationConfigList().map(t => t.Id))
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
