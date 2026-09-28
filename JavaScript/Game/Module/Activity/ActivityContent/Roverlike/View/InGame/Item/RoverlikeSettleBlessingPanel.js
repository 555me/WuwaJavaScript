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
        this.J3v = void 0;
        this.Bco = void 0;
        this.vUv = () =>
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
        this.J3v = new GenericLayout_1.GenericLayout(this.GetGridLayout(1); this.vUv)
    }
    Refresh(e)
    {
        this.GetText(0).SetText(e.length.toString());
        var t = 0 < e.length;
        this.J3v?.SetActive(t);
        this.GetItem(3)?.SetUIActive(!t);
        this.J3v.RefreshByData(e, void 0, !0)
    }
    SelectByKey(e)
    {
        this.J3v?.SelectGridProxyByKey(e, !1)
    }
    ClearSelect()
    {
        this.J3v?.DeselectCurrentGridProxy()
    }
}
exports.RoverlikeSettleBlessingPanel = RoverlikeSettleBlessingPanel;
//# sourceMappingURL=RoverlikeSettleBlessingPanel.js.map
