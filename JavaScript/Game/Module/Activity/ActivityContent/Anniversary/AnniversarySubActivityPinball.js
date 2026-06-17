"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityPinballUiItem = exports.AnniversarySubActivityPinball = void 0;
const DropPackageById_1 = require("../../../../../Core/Define/ConfigQuery/DropPackageById"),
    PinballTaskAll_1 = require("../../../../../Core/Define/ConfigQuery/PinballTaskAll"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    AnniversaryActivityData_1 = require("./AnniversaryActivityData"),
    AnniversarySubActivityDataBase_1 = require("./AnniversarySubActivityDataBase"),
    AnniversaryActivityEnterItem_1 = require("./Item/AnniversaryActivityEnterItem");
class AnniversarySubActivityPinball extends AnniversarySubActivityDataBase_1.AnniversarySubActivityDataBase {
    constructor() {
        super(...arguments), this.gV_ = void 0, this.JXt = 0
    }
    get ActivityData() {
        return this.gV_ || (this.gV_ = this.GetActivityData()), this.gV_
    }
    ClickOpenView() {
        this.ActivityData?.IsUnLock() && ActivityControllerHolder_1.ActivityControllerHolder.PinballController
            .OpenMainRootView()
    }
    GetNewChapter() {
        if (this.ActivityData) {
            var i = TimeUtil_1.TimeUtil.GetServerTime();
            for (const e of this.ActivityData.GetMainChapterList())
                if (0 < e.UnlockTime && i >= e.UnlockTime) {
                    var r = this.ActivityData.GetChapterLockStatus(e.ChapterId),
                        t = this.ActivityData.IsChapterPassed(e.ChapterId);
                    if (1 === r && !t) return !0
                }
        }
        return !1
    }
    GetNextLockedChapterTime() {
        if (!this.ActivityData) return 0;
        var i = TimeUtil_1.TimeUtil.GetServerTime();
        let r = 0,
            t = 0;
        for (const n of this.ActivityData.GetMainChapterList()) {
            var e = 0 < n.UnlockTime,
                a = i < n.UnlockTime;
            e && a && (0 === t || n.UnlockTime < r) && (t = n.ChapterId, r = n.UnlockTime)
        }
        return 0 < t ? r : 0
    }
    GetCurrentProgress() {
        let i = 0;
        if (0 === this.JXt) {
            var r = PinballTaskAll_1.configPinballTaskAll.GetConfigList();
            if (r)
                for (const v of r)
                    if (0 < v.DropId) {
                        var t = DropPackageById_1.configDropPackageById.GetConfig(v.DropId);
                        if (t)
                            for (var [e, a] of t.DropPreview) e === AnniversaryActivityData_1
                                .PERSONAL_ITEM_CONFIG_ID && (this.JXt += a)
                    }
        }
        if (this.ActivityData) {
            r = this.ActivityData?.GetTimeLimitTaskList();
            if (r && 0 < r.length)
                for (const l of r) {
                    var n = l.RewardList;
                    if (n)
                        for (var [s, o] of n) s.ItemId === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID &&
                            l.IsFinished && (i += o)
                }
        }
        return [i, this.JXt]
    }
}
exports.AnniversarySubActivityPinball = AnniversarySubActivityPinball;
class AnniversarySubActivityPinballUiItem extends AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem {
    ChildUpdateTips() {
        var i, r, t = this.GetText(1);
        t && this.Data && (t.SetUIActive(!1), r = this.Data) && r.ActivityData?.IsUnLock() && (r
        .GetNewChapter() ? (t.SetUIActive(!0), t.ShowTextNew("Activity_Anniversary2_01_New")) : 0 < (r = r
                .GetNextLockedChapterTime()) && (i = ConfigManager_1.ConfigManager.TextConfig
                .GetMultiTextByKey("Activity_Anniversary2_01_Time"), r = ModelManager_1.ModelManager
                .ActivityModel.GetRemainTimeText(r, i)) && (t.SetUIActive(!0), t.SetText(r)))
    }
}
exports.AnniversarySubActivityPinballUiItem = AnniversarySubActivityPinballUiItem;
//# sourceMappingURL=AnniversarySubActivityPinball.js.map
