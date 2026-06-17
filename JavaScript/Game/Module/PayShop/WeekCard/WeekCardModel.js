"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeekCardModel = void 0;
const ModelBase_1 = require("../../../../Core/Framework/ModelBase");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
TimeUtil_1 = require("../../../Common/TimeUtil");
ModelManager_1 = require("../../../Manager/ModelManager");
class WeekCardModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.pLg = 0;
        this.vLg = 0;
        this.yLg = 0;
        this.SLg = 0;
        this.MLg = []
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

        return this.MLg[e]
    }
    GetAllWeekCardContentInfos()
    {

        return this.MLg
    }
    SetWeekCardInfo(e)
    {

        this.pLg = e.ukf;
        this.vLg = e.Pbs;
        this.yLg = Number(MathUtils_1.MathUtils.LongToBigInt(e.ckf));
        this.SLg = Number(MathUtils_1.MathUtils.LongToBigInt(e.EndTimeStamp));
        this.MLg = e.dkf, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.ReceiveWeekCardDataEvent)
    }
    GetIsWeekCardBuyOpen()
    {

        var e = TimeUtil_1.TimeUtil.GetServerTime();
        return this.GetActivityEndTime() > e && e >= this.GetActivityBeginTime()
    }
    GetWeekCardGiftData()
    {

        var e = ModelManager_1.ModelManager.PayGiftModel.GetPayGiftDataByType(7);
        if (0 < e.length) return e[0]
    }
    GetActivityEndTime()
    {

        var e = this.GetWeekCardGiftData();
        return e ? e.EndTime : 0
    }
    GetActivityBeginTime()
    {

        var e = this.GetWeekCardGiftData();
        return e ? e.BeginTime : 0
    }
    GetHasBuyWeekCard()
    {

        return 0 < this.SLg
    }
    HasRewardUnReceive()
    {

        return this.GetIsWeekCardInRewardStage() && this.MLg.some(e => 1 === e.H6n)
    }
    GetWeekCardRedDotState()
    {

        return this.HasRewardUnReceive() || (this.GetWeekCardGiftData()?.GetPayShopGoods()?.GetIfNeedRemind() ?? !1)
    }
    GetIsWeekCardInRewardStage()
    {

        return this.GetHasBuyWeekCard() && TimeUtil_1.TimeUtil.SetTimeSecond(this.EndTimeStamp) > TimeUtil_1.TimeUtil.GetServerTime()
    }
    GetWeekCardIsOpen()
    {

        return this.GetHasBuyWeekCard() ? this.GetIsWeekCardInRewardStage() : this.GetIsWeekCardBuyOpen()
    }
}
exports.WeekCardModel = WeekCardModel;
//# sourceMappingURL=WeekCardModel.js.map
