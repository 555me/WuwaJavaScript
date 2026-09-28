"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateRewardItemStage = exports.GachaAccumulateRewardItemStageData = void 0;
const UE = require("ue");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class GachaAccumulateRewardItemStageData
{
    constructor()
    {
        this.AccumulateId = 0;
        this.Data = void 0;
        this.LastData = void 0
    }
}
exports.GachaAccumulateRewardItemStageData = GachaAccumulateRewardItemStageData;
const ReceivedCheckColor = "eae4ab";
class GachaAccumulateRewardItemStage extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.U2i = void 0;
        this.nqe = () =>
        {
            var t = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(this.Pe.AccumulateId);
            e = this.Pe.Data.Status;
            0 === e || 2 === e ? ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.Pe.Data.GetRewardItemList()[0].ConfigId) : (e = t.CollectAllClaimableRewardIds(), ControllerHolder_1.ControllerHolder.GachaAccumulateController.ClaimAccumulateRewardAsync(this.Pe.AccumulateId, e, []))
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText]]
    }
    OnStart()
    {
        this.U2i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this.U2i.Initialize(this.GetItem(3).GetOwner());
        this.U2i.SetAllowClickBack(!1);
        this.U2i.BindOnExtendToggleClicked(this.nqe);
        this.U2i.ShowReceivedCallBack = () => 2 === this.Pe?.Data?.Status;
        this.U2i.ShowReceivableCallBack = () => 1 === this.Pe?.Data?.Status;
        this.GetExtendToggle(0).OnStateChange.Add(this.nqe);
        this.GetExtendToggle(0).OnUndeterminedClicked.Add(this.nqe)
    }
    OnBeforeDestroy()
    {
        this.GetExtendToggle(0)?.OnStateChange.Remove(this.nqe);
        this.GetExtendToggle(0)?.OnUndeterminedClicked.Remove(this.nqe)
    }
    Refresh(t, e, r)
    {
        this.Pe = t;
        this.QZ0(t);
        this.sbi(t);
        this.GetText(5).SetText(t.Data.GachaNum.toString())
    }
    QZ0(t)
    {
        t = t.Data.Status;
        this.GetItem(1).SetUIActive(0 === t);
        this.GetItem(2).SetUIActive(1 === t);
        this.GetItem(4).SetUIActive(2 === t)
    }
    sbi(t)
    {
        var e = t.Data.GetRewardItemList()[0];
        e = [
        {
            ItemId: e.ConfigId,
            IncId: 0
        }, e.Count];
        this.U2i.Refresh(e);
        this.U2i.SetRedDotVisible(1 === t.Data.Status);
        2 === t.Data.Status && this.U2i.SetReceivedColor(ReceivedCheckColor)
    }
}
exports.GachaAccumulateRewardItemStage = GachaAccumulateRewardItemStage;
//# sourceMappingURL=GachaAccumulateRewardItemStage.js.map
