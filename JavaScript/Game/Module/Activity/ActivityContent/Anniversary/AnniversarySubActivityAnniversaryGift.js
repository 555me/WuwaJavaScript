"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityAnniversaryGiftUiItem = exports.AnniversarySubActivityAnniversaryGift = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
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
            r = 0;
        var t = ConfigManager_1.ConfigManager.ActivityTimePointRewardConfig?.GetTimePointRewardListByActivityId(
            this.ActivityId);
        if (t)
            for (const n of t)
                for (const a of n.Rewards) a.Item1 === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (
                    i += a.Item2);
        t = this.GetActivityData()
            ?.GetRewardDataList();
        if (t)
            for (const s of t) {
                var e = ConfigManager_1.ConfigManager.ActivityTimePointRewardConfig.GetTimePointRewardById(s
                .Id);
                if (e)
                    for (const v of e.Rewards) v.Item1 === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID &&
                        2 === s.RewardState && (r += v.Item2)
            }
        return [r, i]
    }
}
exports.AnniversarySubActivityAnniversaryGift = AnniversarySubActivityAnniversaryGift;
class AnniversarySubActivityAnniversaryGiftUiItem extends AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem {
    ChildUpdateTips() {
        var t = this.GetText(1);
        if (t && this.Data) {
            t.SetUIActive(!1);
            var e = this.Data.GetActivityData();
            if (e) {
                e = e.GetRewardDataList();
                if (e && 0 !== e.length) {
                    var n, a = TimeUtil_1.TimeUtil.GetServerTime();
                    let i = 0,
                        r = !1;
                    for (const s of e) {
                        if (1 === s.RewardState) {
                            r = !0;
                            break
                        }
                        0 === s.RewardState && s.RewardTime > a && (0 === i || s.RewardTime < i) && (i = s
                            .RewardTime)
                    }
                    r ? (t.SetUIActive(!0), t.ShowTextNew("Activity_Anniversary2_03_Reward")) : 0 < i && (0 < (
                        e = i * TimeUtil_1.TimeUtil.Millisecond) - a ? (n = ConfigManager_1
                        .ConfigManager.TextConfig.GetMultiTextByKey("Activity_Anniversary2_03_Time"), (
                            e = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(e, n)) && (t
                            .SetUIActive(!0), t.SetText(e))) : (t.SetUIActive(!0), t.ShowTextNew(
                        "Activity_Anniversary2_03_Reward")))
                }
            }
        }
    }
}
exports.AnniversarySubActivityAnniversaryGiftUiItem = AnniversarySubActivityAnniversaryGiftUiItem;
//# sourceMappingURL=AnniversarySubActivityAnniversaryGift.js.map
