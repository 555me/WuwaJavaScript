"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateStageBigRewardPanel = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
class GachaAccumulateStageBigRewardPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.sft = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIText]]
    }
    OnStart()
    {
        this.sft = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this.sft.Initialize(this.GetItem(1).GetOwner());
        this.sft.SetAllowClickBack(!1)
    }
    Refresh(e)
    {
        var t;
        e ? (this.SetUiActive(!0); t = e.GetRewardItemList()[0]; this.sft.Refresh([
        {
            ItemId: t.ConfigId,
            IncId: 0
        }, t.Count]), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 95, "[通用卡池累抽] 阶段大奖刷新", ["档位抽数", e.GachaNum], ["道具Id", t.ConfigId]); this.GetText(2).SetText(e.GachaNum.toString())) : this.SetUiActive(!1)
    }
}
exports.GachaAccumulateStageBigRewardPanel = GachaAccumulateStageBigRewardPanel;
//# sourceMappingURL=GachaAccumulateStageBigRewardPanel.js.map
