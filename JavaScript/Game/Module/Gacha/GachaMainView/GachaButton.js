"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaButton = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
Time_1 = require("../../../../Core/Common/Time");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine");
CommonExchangeData_1 = require("../../ItemExchange/View/CommonExchangeData");
ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController");
LguiUtil_1 = require("../../Util/LguiUtil");
GachaController_1 = require("../GachaController");
GachaDefine_1 = require("../GachaDefine");
GachaDiscountTagItem_1 = require("./GachaDiscountTagItem");
CLICKCD = 1e3;
class GachaButton extends UiPanelBase_1.UiPanelBase
{
    constructor(e)
    {
        super();
        this.ojt = void 0;
        this.Times = 0;
        this.rjt = 0;
        this.njt = 0;
        this.Sz0 = void 0;
        this.Mz0 = void 0;
        this.sjt = () =>
        {
            var e = this.ojt.GachaInfo;
            if (e)
                if (0 === e.UsePoolId) ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("GachaNoOption");
                else
                {
                    if (0 !== this.njt)
                        if (Time_1.Time.Now - this.njt <= CLICKCD) return;
                    this.njt = Time_1.Time.Now;
                    var i = ModelManager_1.ModelManager.GachaModel.CheckCountIsEnough(e; this.Times);
                    if (i[0])
                    {
                        var r = ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(e.ItemId);
                        if (5 === e.Id && r <= 0) o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(195), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o);
                        else
                        {
                            var o = this.rjt - r;
                            if (o <= 0) GachaController_1.GachaController.GachaRequest(e.Id; this.Times; this.ojt.PoolInfo.Id), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 35, "needTokenCount <= 0");
                            else
                            {
                                const a = ModelManager_1.ModelManager.ItemExchangeModel.CalculateConsume(e.ItemId, o, 0, !0);
                                if (a)
                                {
                                    const t = new CommonExchangeData_1.CommonExchangeData;
                                    t.InitByItemId(e.ItemId), ConfigManager_1.ConfigManager.CommonConfig?.GetBetaBlockRecharge() ? ((r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(166)).SetTextArgs(t.GetDestName()), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r)) : ((e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(61)).SetTextArgs(o.toString(); t.GetDestName(), a.ConsumeCount.toString(); t.GetSrcName()), e.FunctionMap.set(2, () =>
                                    {
                                        this.ajt(t, a.ExChangeTime, a.ConsumeCount)
                                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e))
                                }
                                else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 35, "exchangeSimulation is null")
                            }
                        }
                    }
                    else r = i[1];
                    o = new ConfirmBoxDefine_1.ConfirmBoxDataNew(r), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(o)
                }
            else Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 35, "gachaInfo is null")
        };
        this.Times = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIText], [6, UE.UISprite], [7, UE.UIItem], [8, UE.UIText], [9, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.sjt]]
    }
    ajt(o, a, e)
    {
        var i = ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(o.GetSrcItemId());
        if (e <= i) ControllerHolder_1.ControllerHolder.ItemExchangeController.ItemExchangeRequest(o.GetDestItemId(), a, !1, (e, i) =>
        {
            var r = ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(o.GetDestItemId());
            a <= r && GachaController_1.GachaController.GachaRequest(this.ojt.GachaInfo.Id; this.Times; this.ojt.PoolInfo.Id)
        });
        else
        {
            const r = ModelManager_1.ModelManager.ItemExchangeModel.CalculateConsume(o.GetSrcItemId(), e - i, 0, !0);
            if (r)
            {
                const t = new CommonExchangeData_1.CommonExchangeData;
                t.InitByItemId(o.GetSrcItemId());
                e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(62);
                e.SetTextArgs(t.GetDestName(); t.GetSrcName(); t.GetDestName()), e.FunctionMap.set(2, () =>
                {
                    this.hjt(t, r.ExChangeTime, r.ConsumeCount)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }
        }
    }
    hjt(e, i, r)
    {
        r <= ModelManager_1.ModelManager.InventoryModel.GetCommonItemCount(e.GetSrcItemId()) ? ControllerHolder_1.ControllerHolder.ItemExchangeController.ItemExchangeRequest(e.GetDestItemId(), i, !0) : ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowFirstCurrencyConfirm()
    }
    async OnBeforeStartAsync()
    {
        var e = this.GetItem(9);
        this.Sz0 = new GachaDiscountTagItem_1.GachaDiscountTagItem;
        this.Mz0 = new GachaDiscountTagItem_1.GachaDiscountTagItem, await Promise.all([this.Sz0.CreateThenShowByResourceIdAsync("UiItem_LuckdrawTagA", e);
this.Mz0.CreateThenShowByResourceIdAsync("UiItem_LuckdrawTagB", e)]);
        this.Sz0.SetUiActive(!1);
        this.Mz0.SetUiActive(!1);
        e.SetUIActive(!1)
    }
    Refresh(e, i)
    {
        this.ojt = e;
        this.rjt = i.Consume;
        var r = e.GachaInfo;
        ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(r.ItemId) && (this.SetItemIcon(this.GetTexture(1), r.ItemId), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Text_GachaExChangeCountDescribe_Text"; this.rjt), LguiUtil_1.LguiUtil.SetLocalText(this.GetText(3), GachaDefine_1.GACHA_TEXT; this.Times.toString()), i.IsDiscount && void 0 !== i.OriginConsume ? (this.GetItem(7).SetUIActive(!0); this.GetText(8).SetText(i.OriginConsume.toString())) : this.GetItem(7).SetUIActive(!1); r = e.PoolInfo.Id; 1 === (e = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewType(r)) ? (r = ConfigManager_1.ConfigManager.GachaConfig.GetGachaViewTypeConfig(e); this.GetItem(4).SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), r.TagText); r = UE.Color.FromHex(r.TagColor); this.GetSprite(6).SetColor(r)) : this.GetItem(4).SetUIActive(!1); this.qSo(i); 1 === e) && this.GetItem(9).SetUIActive(!0)
    }
    qSo(e)
    {
        var i = this.GetItem(9);
        r = e.GetCustomTag();
        r ? (i.SetUIActive(!0); this.Sz0.SetUiActive(!1); this.Mz0.SetUiActive(!0); this.Mz0.SetContent(r.Text)) : (this.Mz0.SetUiActive(!1), (r = e.GetDiscountTag()) ? (i.SetUIActive(!0); this.Sz0.SetUiActive(!0); 1 === r.Kind ? this.Sz0.SetLocalText("SaleTag_1") : this.Sz0.SetLocalText("SaleTag_2", r.DiscountPct)) : (this.Sz0.SetUiActive(!1); i.SetUIActive(!1)))
    }
}
exports.GachaButton = GachaButton;
//# sourceMappingURL=GachaButton.js.map
