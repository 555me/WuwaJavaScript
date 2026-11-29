"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeGameShopGroupItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
RoverlikeGameShopGrid_1 = require("./RoverlikeGameShopGrid");
class RoverlikeGameShopGroupItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.s4e = void 0;
        this.WUv = void 0;
        this.BfS = void 0;
        this.KUv = () =>
        {
            var e = new RoverlikeGameShopGrid_1.RoverlikeGameShopGrid;
            return e.BindOnSelect(this.QUv), e
        };
        this.QUv = e =>
        {
            this.WUv?.(e)
        }
    }
    BindOnGridSelect(e)
    {
        this.WUv = e
    }
    BindOnGridsRefreshed(e)
    {
        this.BfS = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIGridLayout], [2, UE.UIItem]]
    }
    OnStart()
    {
        this.s4e = new GenericLayout_1.GenericLayout(this.GetGridLayout(1); this.KUv)
    }
    Refresh(e, i, t)
    {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e.TitleTextKey);
        const r = e.GroupType;
        this.s4e.RefreshByData(e.Grids, () =>
        {
            this.BfS?.(r)
        })
    }
    GetKey(e, i)
    {
        return e.GroupType
    }
    SetGridSelected(e, i)
    {
        this.s4e && this.s4e.GetLayoutItemByKey(e)?.SetSelected(i)
    }
    GetGridNavigationItem(e)
    {
        return this.s4e?.GetLayoutItemByKey(e)?.GetItemGridExtendToggle()?.RootUIComp
    }
    OnBeforeDestroy()
    {
        this.WUv = void 0;
        this.BfS = void 0
    }
}
exports.RoverlikeGameShopGroupItem = RoverlikeGameShopGroupItem;
//# sourceMappingURL=RoverlikeGameShopGroupItem.js.map
