"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WheelTowerSettlementBossResultPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
GenericScrollViewNew_1 = require("../../../../../Util/ScrollView/GenericScrollViewNew");
WheelTowerSettlementBossItem_1 = require("./WheelTowerSettlementBossItem");
class WheelTowerSettlementBossResultPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.rof = void 0;
        this.oof = () => new WheelTowerSettlementBossItem_1.WheelTowerSettlementBossItem
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UIItem]]
    }
    OnStart()
    {
        this.rof = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0); this.oof)
    }
    Refresh(e)
    {
        this.rof?.RefreshByData(e, void 0, !0)
    }
    SetBossScrollEnable(e)
    {
        this.rof?.SetVerticalScrollEnable(e)
    }
}
exports.WheelTowerSettlementBossResultPanel = WheelTowerSettlementBossResultPanel;
//# sourceMappingURL=WheelTowerSettlementBossResultPanel.js.map
