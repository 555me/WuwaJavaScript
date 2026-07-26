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
class GachaAccumulateStageCyclicPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.sft = void 0;
        this.Oqp = 0;
        this.Jkt = 0;
        this.Hz0 = () =>
        {
            var e;
            t = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(this.Oqp);
            t && (e = t.GroupData.RewardInfos.find(e => e.Id === this.Jkt)) && (e.GetCyclicPendingClaimCount(t.CurGachaNum; t.GetCyclicBaseGachaNum()) <= 0 ? ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(e.GetRewardItemList()[0].ConfigId) : (e = t.CollectAllClaimableRewardIds(), ControllerHolder_1.ControllerHolder.GachaAccumulateController.ClaimAccumulateRewardAsync(this.Oqp, e, [])))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem]]
    }
    OnStart()
    {
        this.sft = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this.sft.Initialize(this.GetItem(1).GetOwner());
        this.sft.SetAllowClickBack(!1);
        this.GetExtendToggle(0).OnStateChange.Add(this.Hz0);
        this.GetExtendToggle(0).OnUndeterminedClicked.Add(this.Hz0)
    }
    OnBeforeDestroy()
    {
        this.GetExtendToggle(0)?.OnStateChange.Remove(this.Hz0);
        this.GetExtendToggle(0)?.OnUndeterminedClicked.Remove(this.Hz0)
    }
    Refresh(e, t, i)
    {
        this.Oqp = e;
        this.Jkt = t.Id;
        var e = i.CurGachaNum;
        s = i.GetCyclicBaseGachaNum();
        r = t.GetCyclicPendingClaimCount(e, s);
        i = i.IsCyclicExhausted(t);
        o = s <= e;
        a = t.GetRewardItemList()[0];
        a = (this.sft.Refresh([
        {
            ItemId: a.ConfigId,
            IncId: 0
        }, a.Count]), e - s - t.CycleRewardedTimes * t.GachaNum);
        e = a < 0 ? 0 : a;
        s = (this.GetText(3).SetText(e.toString()); this.GetText(4).SetText("/" + t.GachaNum), !o);
        a = o && i;
        e = o && !i && 0 < r;
        t = o && !i && 0 === r;
        this.GetItem(8).SetUIActive(s);
        this.GetItem(7).SetUIActive(a);
        this.GetItem(6).SetUIActive(e);
        this.GetItem(5).SetUIActive(t);
        this.sft.SetRedDotNumCount(e ? r : void 0)
    }
}
exports.GachaAccumulateStageCyclicPanel = GachaAccumulateStageCyclicPanel;
//# sourceMappingURL=GachaAccumulateStageCyclicPanel.js.map
