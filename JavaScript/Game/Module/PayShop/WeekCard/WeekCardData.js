"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.WeekCardData = void 0;
const MathUtils_1 = require("../../../../Core/Utils/MathUtils");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
class WeekCardData
{
    constructor(e)
    {
        this.pLg = 0;
        this.vLg = 0;
        this.yLg = 0;
        this.SLg = 0;
        this.m80 = [];
        this.Update(e)
    }
    Update(e)
    {
        this.pLg = e.ukf;
        this.vLg = e.Pbs;
        this.yLg = Number(MathUtils_1.MathUtils.LongToBigInt(e.ckf));
        this.SLg = Number(MathUtils_1.MathUtils.LongToBigInt(e.EndTimeStamp));
        this.m80 = e.dkf
    }
    get WeekCardId()
    {
        return this.pLg
    }
    get Days()
    {
        return this.vLg
    }
    get BuyTimeStamp()
    {
        return this.yLg
    }
    get EndTimeStamp()
    {
        return this.SLg
    }
    GetWeekCardContentInfo(e)
    {
        return this.m80[e]
    }
    GetAllWeekCardContentInfos()
    {
        return this.m80
    }
    GetWeekCardGiftData()
    {
        const t = ConfigManager_1.ConfigManager.WeekCardConfig.GetConfig(this.pLg);
        if (t) return ModelManager_1.ModelManager.PayGiftModel.GetPayGiftDataByType(7).find(e => e.Id === t.PayGiftId)
    }
    GetActivityBeginTime()
    {
        return this.GetWeekCardGiftData()?.BeginTime ?? 0
    }
    GetActivityEndTime()
    {
        return this.GetWeekCardGiftData()?.EndTime ?? 0
    }
    GetIsWeekCardBuyOpen()
    {
        var e = TimeUtil_1.TimeUtil.GetServerTime();
        return this.GetActivityEndTime() > e && e >= this.GetActivityBeginTime()
    }
    GetHasBuyWeekCard()
    {
        return 0 < this.SLg
    }
    GetIsWeekCardInRewardStage()
    {
        return this.GetHasBuyWeekCard() && TimeUtil_1.TimeUtil.SetTimeSecond(this.SLg) > TimeUtil_1.TimeUtil.GetServerTime()
    }
    HasRewardUnReceive()
    {
        return this.GetIsWeekCardInRewardStage() && this.m80.some(e => 1 === e.H6n)
    }
    GetWeekCardRedDotState()
    {
        return this.HasRewardUnReceive() || (this.GetWeekCardGiftData()?.GetPayShopGoods()?.GetIfNeedRemind() ?? !1)
    }
    GetWeekCardIsOpen()
    {
        return this.GetHasBuyWeekCard() ? this.GetIsWeekCardInRewardStage() : this.GetIsWeekCardBuyOpen()
    }
}
exports.WeekCardData = WeekCardData;
//# sourceMappingURL=WeekCardData.js.map
