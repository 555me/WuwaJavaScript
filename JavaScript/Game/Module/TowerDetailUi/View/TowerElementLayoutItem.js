"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TowerElementLayoutItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../Util/Layout/GenericLayout");
TowerElementItem_1 = require("./TowerElementItem");
class TowerElementLayoutItem extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Mli = void 0;
        this.NDo = () =>
        {
            return new TowerElementItem_1.TowerElementItem
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIHorizontalLayout], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.Mli = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(0); this.NDo)
    }
    Refresh(e)
    {
        var t = 0 < e?.length;
        this.SetUiActive(t);
        this.Mli.RefreshByData(e)
    }
    OnBeforeDestroy()
    {
        this.Mli = void 0
    }
}
exports.TowerElementLayoutItem = TowerElementLayoutItem;
//# sourceMappingURL=TowerElementLayoutItem.js.map
