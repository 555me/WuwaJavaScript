"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeekCardViewModel = void 0;
const Log_1 = require("../../../../Core/Common/Log");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
ActivityManager_1 = require("../../Activity/ActivityManager");
class WeekCardViewModel
{
    constructor(e)
    {
        this.C80 = e
    }
    Ohv()
    {
        return ActivityManager_1.ActivityManager.GetActivityController(Protocol_1.Aki.Protocol.uks.Proto_NewPlayerSupportActivityV2)
    }
    p80()
    {
        var e = ConfigManager_1.ConfigManager.WeekCardConfig.GetConfigListByKind(this.C80);
        if (0 === e.length) return 0;
        if (1 === e.length) return e[0].Id;
        const r = TimeUtil_1.TimeUtil.GetServerTime();
        var t = e.find(e => ModelManager_1.ModelManager.WeekCardModel.GetById(e.Id)?.GetIsWeekCardInRewardStage() ?? !1);
        return (t || e.find(e =>
        {
            e = ModelManager_1.ModelManager.PayGiftModel.GetPayGiftDataById(e.PayGiftId);
            return !!e && r >= e.BeginTime && e.EndTime > r
        }) || e[0]).Id
    }
    GetTargetWeekCardId()
    {
        return this.p80()
    }
    GetTargetCard()
    {
        var e = this.p80();
        if (0 !== e) return ModelManager_1.ModelManager.WeekCardModel.GetById(e)
    }
    v80()
    {
        var e = this.p80();
        if (0 !== e)
        {
            e = ConfigManager_1.ConfigManager.WeekCardConfig.GetConfig(e);
            if (e) return ModelManager_1.ModelManager.PayGiftModel.GetPayGiftDataById(e.PayGiftId)
        }
    }
    y80()
    {
        var e;
        r = this.v80();
        return !!r && (e = TimeUtil_1.TimeUtil.GetServerTime()) >= r.BeginTime && r.EndTime > e
    }
    IsBuy()
    {
        return this.GetTargetCard()?.GetHasBuyWeekCard() ?? !1
    }
    IsBuyOpen()
    {
        return this.y80()
    }
    IsInRewardStage()
    {
        return this.GetTargetCard()?.GetIsWeekCardInRewardStage() ?? !1
    }
    IsKindOpen()
    {
        return this.IsBuy() ? this.IsInRewardStage() : this.y80()
    }
    GetCountDownLeftSec()
    {
        var e = this.GetTargetCard();
        return e?.GetHasBuyWeekCard() ? TimeUtil_1.TimeUtil.SetTimeSecond(e.EndTimeStamp) - TimeUtil_1.TimeUtil.GetServerTime() : 1 === this.C80 ? (e = this.Ohv()?.ActivityData) ? e.GetDisplayRemainEndTime() - TimeUtil_1.TimeUtil.GetServerTime() : 0 : (e = this.v80()) ? e.EndTime - TimeUtil_1.TimeUtil.GetServerTime() : 0
    }
    GetCountDownTextKey()
    {
        return this.IsBuy() ? "WeekCard_1005" : "WeekCard_1004"
    }
    GetWeekCardContentInfo(e)
    {
        return this.GetTargetCard()?.GetWeekCardContentInfo(e)
    }
    GetContentRewardTexturePath(e)
    {
        e = ConfigManager_1.ConfigManager.WeekCardConfig.GetContentConfig(e)?.RewardTexture;
        if (e && 0 !== e.length) return e
    }
    GetTotalRewardData()
    {
        var e = this.GetTargetCard()?.GetAllWeekCardContentInfos() ?? [];
        const t = new Map;
        return e.forEach(e =>
        {
            Object.entries(e.gRf).forEach(([e, r]) =>
            {
                e = Number(e);
                t.has(e) ? t.set(e, t.get(e) + r) : t.set(e, r)
            })
        }), Array.from(t.entries()).map(([e, r]) => (
        {
            ItemId: e,
            Count: r,
            Tips: ""
        })).sort((e, r) => e.ItemId - r.ItemId)
    }
    GetSendCostItemData()
    {
        var e = this.v80();
        if (e)
        {
            var r = ActivityControllerHolder_1.ActivityControllerHolder.TotalTopUpController;
            if (r)
            {
                var t = r.GetSingleActivityData();
                if (t)
                {
                    t = ConfigManager_1.ConfigManager.TotalTopUpConfig.GetTotalUpScoreIcon(t.Id);
                    if (t)
                    {
                        e = e.GetPayShopGoods();
                        if (e)
                        {
                            r = r.GetGoodsScore(e.GetGoodsData().Id);
                            if (!(r <= 0)) return {
                                Tips: "WeekCard_1009",
                                IconPath: t,
                                Count: r
                            }
                        }
                    }
                }
            }
        }
    }
    GetPrice()
    {
        return (this.v80()?.GetPayShopGoods())?.GetDirectPriceText() ?? ""
    }
    GetBuyButtonText()
    {
        return this.IsBuy() ? "WeekCard_1008" : "WeekCard_1007"
    }
    GetTitleTextKey()
    {
        var e = this.p80();
        if (0 !== e)
        {
            e = ConfigManager_1.ConfigManager.WeekCardConfig.GetConfig(e)?.Title;
            if (void 0 !== e && 0 !== e.length) return e
        }
    }
    GetDiscountTexturePath()
    {
        var e = this.p80();
        if (0 !== e)
        {
            e = ConfigManager_1.ConfigManager.WeekCardConfig.GetConfig(e)?.DiscountTexture;
            if (void 0 !== e && 0 !== e.length) return e
        }
    }
    GetHelpGroupId()
    {
        var e = this.p80();
        if (0 !== e) return ConfigManager_1.ConfigManager.WeekCardConfig.GetConfig(e)?.HelpGroupId
    }
    GetRedDotState()
    {
        return this.GetTargetCard()?.GetWeekCardRedDotState() ?? !1
    }
    GetPayGiftId()
    {
        return this.v80()?.Id
    }
    GetPayShopGoodsId()
    {
        return this.v80()?.GetPayShopGoods()?.GetGoodsId()
    }
    async RequestInfo()
    {
        var e = this.p80();
        return 0 !== e && ControllerHolder_1.ControllerHolder.WeekCardController.RequestWeekCardInfo(e)
    }
    OnBuy()
    {
        var e = this.p80();
        r = 0 === e ? void 0 : ConfigManager_1.ConfigManager.WeekCardConfig.GetConfig(e);
        t = this.GetPayGiftId();
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 96, "[周卡] VM.OnBuy", ["Kind";
this.C80], ["TargetWeekCardId", e], ["ConfigPayGiftId", r?.PayGiftId ?? -1], ["ResolvedGiftId", t ?? -1]), void 0 !== t && ControllerHolder_1.ControllerHolder.PayGiftController.SdkPay(t)
    }
    async OnReceiveReward(e)
    {
        return ControllerHolder_1.ControllerHolder.WeekCardController.RequestWeekCardReward(e)
    }
    OnAfterShow()
    {
        (this.v80()?.GetPayShopGoods())?.SaveRemindState(TimeUtil_1.TimeUtil.GetServerTime())
    }
}
exports.WeekCardViewModel = WeekCardViewModel;
//# sourceMappingURL=WeekCardViewModel.js.map
