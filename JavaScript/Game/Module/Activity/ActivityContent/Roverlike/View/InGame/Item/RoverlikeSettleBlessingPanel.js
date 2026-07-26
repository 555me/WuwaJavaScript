"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeSettleBlessingPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../../Ui/Base/UiPanelBase");
GenericLayout_1 = require("../../../../../../Util/Layout/GenericLayout");
RoverlikeBlessingSuitBlessItem_1 = require("../../Action/Item/RoverlikeBlessingSuitBlessItem");
class RoverlikeSettleBlessingPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.KUv = void 0;
        this.Bco = void 0;
        this.URv = () =>
        {
            var e = new RoverlikeBlessingSuitBlessItem_1.RoverlikeBlessingSuitBlessItem;
            return e.BindOnItemClick(this.CMf), e
        };
        this.CMf = e =>
        {
            this.Bco?.(e)
        }
    }
    BindOnItemClick(e)
    {
        this.Bco = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIGridLayout], [2, UE.UIItem], [3, UE.UIItem]]
    }
    OnStart()
    {
        this.KUv = new GenericLayout_1.GenericLayout(this.GetGridLayout(1); this.URv)
    }
    Refresh(e)
    {
        this.GetText(0).SetText(e.length.toString());
        var t = 0 < e.length;
        this.KUv?.SetActive(t);
        this.GetItem(3)?.SetUIActive(!t);
        this.KUv.RefreshByData(e, void 0, !0)
    }
    SelectByKey(e)
    {
        this.KUv?.SelectGridProxyByKey(e, !1)
    }
    ClearSelect()
    {
        this.KUv?.DeselectCurrentGridProxy()
    }
}
exports.RoverlikeSettleBlessingPanel = RoverlikeSettleBlessingPanel;
//# sourceMappingURL=RoverlikeSettleBlessingPanel.js.map
