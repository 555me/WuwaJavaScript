"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateRewardItem = exports.GachaAccumulateRewardItemData = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid");
ItemRewardSelectViewDefine_1 = require("../../../Inventory/Views/ItemRewardSelectViewDefine");
ItemDefines_1 = require("../../../Item/Data/ItemDefines");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
class GachaAccumulateRewardItemData
{
    constructor()
    {
        this.AccumulateId = 0;
        this.Data = void 0;
        this.IfSpecial = !1;
        this.LastData = void 0
    }
}
exports.GachaAccumulateRewardItemData = GachaAccumulateRewardItemData;
class GachaAccumulateRewardItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Pe = void 0;
        this.U2i = void 0;
        this.nqe = () =>
        {
            if (1 === this.Pe.Data.Status)
                if (this.Pe.IfSpecial)
                {
                    const t = new ItemRewardSelectViewDefine_1.ItemRewardSelectViewOpenParam;
                    var e = this.Pe.Data.GetRewardItemList()[0].ConfigId;
                    e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(e).Parameters.get(ItemDefines_1.EItemFunctionType.ManualOpenGift) ?? 0;
                    t.GiftPackageId = e;
                    t.AccumulateSourceId = this.Pe.AccumulateId;
                    t.OnSelectItemCallBack = (e, t) =>
                    {
                        ControllerHolder_1.ControllerHolder.GachaAccumulateController.ClaimAccumulateRewardAsync(this.Pe.AccumulateId, [this.Pe.Data.Id], [t])
                    }, UiManager_1.UiManager.CloseView("GachaAccumulateBonusView", () =>
                    {
                        UiManager_1.UiManager.OpenView("ItemRewardSelectView", t)
                    })
                }
            else
            {
                e = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(this.Pe.AccumulateId).CollectAllClaimableRewardIds();
                ControllerHolder_1.ControllerHolder.GachaAccumulateController.ClaimAccumulateRewardAsync(this.Pe.AccumulateId, e, [])
            }
            else ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(this.Pe.Data.GetRewardItemList()[0].ConfigId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIText], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UISprite], [13, UE.UIItem], [14, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.nqe]]
    }
    OnStart()
    {
        this.U2i = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
        this.U2i.Initialize(this.GetItem(5).GetOwner());
        this.U2i.SetAllowClickBack(!1)
    }
    RefreshSpriteWidth(e)
    {
        this.GetSprite(11).SetWidth(e)
    }
    Refresh(e, t, i)
    {
        this.Pe = e;
        this.rQp(e);
        this.e6e(e);
        this.Bqp(e);
        this.Qbe(e);
        this.kqp(e);
        this.sbi(e);
        this.BNe(e);
        this.qqp(e)
    }
    qqp(e)
    {
        var t = this.GetSprite(11);
        i = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e.AccumulateId).CurGachaNum;
        r = e.Data?.GachaNum ?? 0;
        r <= i ? t.fillAmount = 1 : (e = e.LastData?.GachaNum ?? 0; t.fillAmount = (t = (i - e) / (r - e)) < 0 ? 0 : 1 < t ? 1 : t)
    }
    Qbe(e)
    {
        this.GetText(6).SetText(e.Data.GachaNum.toString())
    }
    sbi(e)
    {
        e = e.Data.GetRewardItemList()[0];
        e = [
        {
            ItemId: e.ConfigId,
            IncId: 0
        }, e.Count];
        this.U2i.Refresh(e)
    }
    kqp(e)
    {
        var t = this.GetItem(7);
        i = this.GetItem(8);
        e = 2 === e.Data.Status || 1 === e.Data.Status;
        t.SetUIActive(!e);
        i.SetUIActive(e)
    }
    rQp(e)
    {
        var t = 2 === e.Data.Status || 1 === e.Data.Status;
        this.GetItem(3).SetUIActive(!1);
        this.GetItem(4).SetUIActive(!1);
        this.GetItem(1).SetUIActive(!1);
        this.GetItem(2).SetUIActive(!1), (e.IfSpecial ? t ? this.GetItem(3) : this.GetItem(4) : t ? this.GetItem(1) : this.GetItem(2)).SetUIActive(!0)
    }
    e6e(e)
    {
        var t = 2 === e.Data.Status;
        this.GetItem(14).SetUIActive(!1);
        this.GetItem(13).SetUIActive(!1), (e.IfSpecial ? this.GetItem(14) : this.GetItem(13)).SetUIActive(t)
    }
    Bqp(e)
    {
        this.GetItem(9).SetUIActive(e.IfSpecial)
    }
    BNe(e)
    {
        this.GetItem(10).SetUIActive(1 === e.Data.Status)
    }
}
exports.GachaAccumulateRewardItem = GachaAccumulateRewardItem;
//# sourceMappingURL=GachaAccumulateRewardItem.js.map
