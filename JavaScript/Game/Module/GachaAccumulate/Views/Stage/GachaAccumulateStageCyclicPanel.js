"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateStageCyclicPanel = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
ReceivedCheckColor = "eae4ab";
class GachaAccumulateStageCyclicPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.sft = void 0;
        this.Oqp = 0;
        this.Jkt = 0;
        this.cWy = !1;
        this.dWy = !1;
        this.XZ0 = () =>
        {
            var e;
            t = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(this.Oqp);
            t && (e = t.GroupData.RewardInfos.find(e => e.Id === this.Jkt)) && (e.GetCyclicPendingClaimCount(t.CurGachaNum; t.GetCyclicBaseGachaNum()) <= 0 ? ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e.GetRewardItemList()[0].ConfigId) : (e = t.CollectAllClaimableRewardIds(), ControllerHolder_1.ControllerHolder.GachaAccumulateController.ClaimAccumulateRewardAsync(this.Oqp, e, [])))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIText]]
    }
    OnStart()
    {
        this.sft = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this.sft.Initialize(this.GetItem(1).GetOwner());
        this.sft.SetAllowClickBack(!1);
        this.sft.ShowReceivableCallBack = () => this.cWy;
        this.sft.ShowReceivedCallBack = () => this.dWy;
        this.GetExtendToggle(0).OnStateChange.Add(this.XZ0);
        this.GetExtendToggle(0).OnUndeterminedClicked.Add(this.XZ0)
    }
    OnBeforeDestroy()
    {
        this.GetExtendToggle(0)?.OnStateChange.Remove(this.XZ0);
        this.GetExtendToggle(0)?.OnUndeterminedClicked.Remove(this.XZ0)
    }
    Refresh(e, t, i)
    {
        this.Oqp = e;
        this.Jkt = t.Id;
        var e = i.CurGachaNum;
        s = i.GetCyclicBaseGachaNum();
        h = t.GetCyclicPendingClaimCount(e, s);
        i = i.IsCyclicExhausted(t);
        r = s <= e;
        o = !r;
        a = r && i;
        l = r && !i && 0 < h;
        r = r && !i && 0 === h;
        n = (this.cWy = l; this.dWy = a; t.GetRewardItemList()[0]);
        n = (this.sft.Refresh([
        {
            ItemId: n.ConfigId,
            IncId: 0
        }, n.Count]), a && this.sft.SetReceivedColor(ReceivedCheckColor), t.GachaNum);
        let m; -
        1 === t.CycleCount ? m = e - s - t.CycleRewardedTimes * n : i ? m = n : (m = e - s; i = t.CycleCount * n, m > i && (m = i)), m < 0 && (m = 0);
        this.GetText(3).SetText(m.toString());
        this.GetText(4).SetText("/" + n);
        this.GetItem(8).SetUIActive(o);
        this.GetItem(7).SetUIActive(a);
        this.GetItem(6).SetUIActive(l);
        this.GetItem(5).SetUIActive(r);
        this.GetItem(2).SetUIActive(!o);
        e = this.GetText(9);
        e.SetChangeColor(l, e.changeColor);
        this.sft.SetRedDotNumCount(l ? h : void 0);
        this.GetExtendToggle(0).SetSelfInteractive(!o);
        this.sft.GetItemGridExtendToggle()?.SetSelfInteractive(!o)
    }
}
exports.GachaAccumulateStageCyclicPanel = GachaAccumulateStageCyclicPanel;
//# sourceMappingURL=GachaAccumulateStageCyclicPanel.js.map
