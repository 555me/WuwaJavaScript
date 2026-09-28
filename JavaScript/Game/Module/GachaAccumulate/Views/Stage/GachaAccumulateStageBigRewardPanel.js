"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateStageBigRewardPanel = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
ReceivedCheckColor = "eae4ab";
class GachaAccumulateStageBigRewardPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.sft = void 0;
        this.Oqp = 0;
        this.uWy = void 0;
        this.XZ0 = () =>
        {
            var e;
            this.uWy && (1 !== this.uWy.Status ? ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.uWy.GetRewardItemList()[0].ConfigId) : (e = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(this.Oqp)) && (e = e.CollectAllClaimableRewardIds(), ControllerHolder_1.ControllerHolder.GachaAccumulateController.ClaimAccumulateRewardAsync(this.Oqp, e, [])))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIText]]
    }
    OnStart()
    {
        this.sft = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this.sft.Initialize(this.GetItem(1).GetOwner());
        this.sft.SetAllowClickBack(!1);
        this.sft.BindOnExtendToggleClicked(this.XZ0);
        this.sft.ShowReceivedCallBack = () => 2 === this.uWy?.Status;
        this.sft.ShowReceivableCallBack = () => 1 === this.uWy?.Status;
        this.GetExtendToggle(0).OnStateChange.Add(this.XZ0);
        this.GetExtendToggle(0).OnUndeterminedClicked.Add(this.XZ0)
    }
    OnBeforeDestroy()
    {
        this.GetExtendToggle(0)?.OnStateChange.Remove(this.XZ0);
        this.GetExtendToggle(0)?.OnUndeterminedClicked.Remove(this.XZ0)
    }
    Refresh(e, t)
    {
        this.Oqp = e, (this.uWy = t) ? (this.SetUiActive(!0); e = t.GetRewardItemList()[0]; this.sft.Refresh([
        {
            ItemId: e.ConfigId,
            IncId: 0
        }, e.Count]); this.sft.SetRedDotVisible(1 === t.Status); 2 === t.Status && this.sft.SetReceivedColor(ReceivedCheckColor), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[通用卡池累抽] 阶段大奖刷新", ["档位抽数", t.GachaNum], ["道具Id", e.ConfigId]); this.GetText(2).SetText(t.GachaNum.toString())) : this.SetUiActive(!1)
    }
}
exports.GachaAccumulateStageBigRewardPanel = GachaAccumulateStageBigRewardPanel;
//# sourceMappingURL=GachaAccumulateStageBigRewardPanel.js.map
