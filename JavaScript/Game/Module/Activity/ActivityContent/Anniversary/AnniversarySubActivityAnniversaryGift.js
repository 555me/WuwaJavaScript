"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityAnniversaryGiftUiItem = exports.AnniversarySubActivityAnniversaryGift = void 0;
const StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    AnniversaryActivityData_1 = require("./AnniversaryActivityData"),
    AnniversarySubActivityDataBase_1 = require("./AnniversarySubActivityDataBase"),
    AnniversaryActivityEnterItem_1 = require("./Item/AnniversaryActivityEnterItem");
class AnniversarySubActivityAnniversaryGift extends AnniversarySubActivityDataBase_1.AnniversarySubActivityDataBase {
    constructor() {
        super(...arguments), this.gV_ = void 0
    }
    get ActivityData() {
        return this.gV_ || (this.gV_ = this.GetActivityData()), this.gV_
    }
    GetCurrentProgress() {
        let i = 0,
            t = 0;
        var r = this.GetActivityData()?.GetRewardDataList();
        if (r)
            for (const s of r)
                for (const a of ConfigManager_1.ConfigManager.ActivityTimePointRewardConfig.GetTimePointRewardById(s.Id).Rewards) {
                    var e = a.Item1,
                        n = a.Item2;
                    e === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (i += n, 1 === s.RewardState) && (t += n)
                }
        return [t, i]
    }
}
exports.AnniversarySubActivityAnniversaryGift = AnniversarySubActivityAnniversaryGift;
class AnniversarySubActivityAnniversaryGiftUiItem extends AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem {
    ChildUpdateTips() {
        var r = this.GetText(1);
        if (r && this.Data) {
            r.SetUIActive(!1);
            var e = this.Data.GetActivityData();
            if (e) {
                e = e.GetRewardDataList();
                if (e && 0 !== e.length) {
                    var n, s = TimeUtil_1.TimeUtil.GetServerTime();
                    let i = 0,
                        t = !1;
                    for (const a of e) {
                        if (1 === a.RewardState) {
                            t = !0;
                            break
                        }
                        0 === a.RewardState && a.RewardTime > s && (0 === i || a.RewardTime < i) && (i = a.RewardTime)
                    }
                    t ? (r.SetUIActive(!0), r.ShowTextNew("Activity_Anniversary2_03_Reward")) : 0 < i && (e = (i - TimeUtil_1.TimeUtil.GetServerTimeStamp()) * TimeUtil_1.TimeUtil.Millisecond, e = TimeUtil_1.TimeUtil.GetCountDownDataFormat2(e).CountDownText ?? "") && 0 !== e.length && (r.SetUIActive(!0), n = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Activity_Anniversary2_03_Time"), r.SetText(StringUtils_1.StringUtils.Format(n, e)))
                }
            }
        }
    }
}
exports.AnniversarySubActivityAnniversaryGiftUiItem = AnniversarySubActivityAnniversaryGiftUiItem;
//# sourceMappingURL=AnniversarySubActivityAnniversaryGift.js.map