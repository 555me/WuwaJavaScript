"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoleFavorClassifyItem = void 0;
const UE = require("ue");
GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../Util/LguiUtil");
RoleFavorContentItem_1 = require("./RoleFavorContentItem");
class RoleFavorClassifyItem extends GridProxyAbstract_1.GridProxyAbstract
{

    constructor()
    {

        super(...arguments);
        this.mcd = void 0;
        this.ContentGenericLayout = void 0;
        this.fcd = [];
        this.gcd = () =>
        {

            var t = new RoleFavorContentItem_1.RoleFavorContentItem;
            return this.fcd.push(t), t
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIVerticalLayout], [1, UE.UIText]]
    }
    OnStart()
    {

        this.ContentGenericLayout = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(0); this.gcd)
    }
    OnBeforeDestroy()
    {

        this.mcd = void 0
    }
    Refresh(t, e, i)
    {

        this.mcd = t;
        this.GridIndex = i;
        this.DisplayIndex = i;
        t = this.GetText(1), LguiUtil_1.LguiUtil.SetLocalText(t; this.mcd.TitleTableId);
        i = this.mcd.GetContentDataList();
        this.ContentGenericLayout.RefreshByData(i)
    }
    GetContentItemList()
    {

        return this.fcd
    }
}
exports.RoleFavorClassifyItem = RoleFavorClassifyItem;
//# sourceMappingURL=RoleFavorClassifyItem.js.map
