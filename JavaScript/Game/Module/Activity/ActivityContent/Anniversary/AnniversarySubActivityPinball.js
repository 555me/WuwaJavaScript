"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityPinballUiItem = exports.AnniversarySubActivityPinball = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    AnniversaryActivityData_1 = require("./AnniversaryActivityData"),
    AnniversarySubActivityDataBase_1 = require("./AnniversarySubActivityDataBase"),
    AnniversaryActivityEnterItem_1 = require("./Item/AnniversaryActivityEnterItem");
class AnniversarySubActivityPinball extends AnniversarySubActivityDataBase_1.AnniversarySubActivityDataBase {
    constructor() {
        super(...arguments), this.gV_ = void 0
    }
    get ActivityData() {
        return this.gV_ || (this.gV_ = this.GetActivityData()), this.gV_
    }
    ClickOpenView() {
        this.ActivityData?.IsUnLock() && ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenMainRootView()
    }
    GetNewChapter() {
        if (this.ActivityData) {
            var t = TimeUtil_1.TimeUtil.GetServerTime();
            for (const e of this.ActivityData.GetMainChapterList())
                if (0 < e.UnlockTime && t >= e.UnlockTime) {
                    var i = this.ActivityData.GetChapterLockStatus(e.ChapterId),
                        r = this.ActivityData.IsChapterPassed(e.ChapterId);
                    if (1 === i && !r) return !0
                }
        }
        return !1
    }
    GetNextLockedChapterTime() {
        if (!this.ActivityData) return 0;
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        let i = 0,
            r = 0;
        for (const e of this.ActivityData.GetMainChapterList()) 0 < e.UnlockTime && t < e.UnlockTime && (0 === r || e.UnlockTime < i) && (r = e.ChapterId, i = e.UnlockTime);
        return 0 < r ? i - t : 0
    }
    GetCurrentProgress() {
        let t = 0,
            i = 0;
        var r = this.ActivityData?.GetTimeLimitTaskList();
        if (r)
            for (const a of r) {
                var e = a.RewardList;
                if (e)
                    for (var [s, n] of e) s.ItemId === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (t += n, a.IsFinished) && (i += n)
            }
        return [i, t]
    }
}
exports.AnniversarySubActivityPinball = AnniversarySubActivityPinball;
class AnniversarySubActivityPinballUiItem extends AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem {
    ChildUpdateTips() {
        var t, i = this.GetText(1);
        i && this.Data && (i.SetUIActive(!1), t = this.Data) && (t.GetNewChapter() ? (i.SetUIActive(!0), i.ShowTextNew("Activity_Anniversary2_01_New")) : 0 < (t = t.GetNextLockedChapterTime()) && 0 < Math.ceil(t / 3600) && (i.SetUIActive(!0), i.ShowTextNew("Activity_Anniversary2_01_Time")))
    }
}
exports.AnniversarySubActivityPinballUiItem = AnniversarySubActivityPinballUiItem;
//# sourceMappingURL=AnniversarySubActivityPinball.js.map