"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityWuWuPackUiItem = exports.AnniversarySubActivityWuWuPack = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    AnniversaryActivityData_1 = require("./AnniversaryActivityData"),
    AnniversarySubActivityDataBase_1 = require("./AnniversarySubActivityDataBase"),
    AnniversaryActivityEnterItem_1 = require("./Item/AnniversaryActivityEnterItem");
class AnniversarySubActivityWuWuPack extends AnniversarySubActivityDataBase_1.AnniversarySubActivityDataBase {
    constructor() {
        super(...arguments), this.gV_ = void 0
    }
    get ActivityData() {
        return this.gV_ || (this.gV_ = this.GetActivityData()), this.gV_
    }
    ClickOpenView() {}
    GetCurrentProgress() {
        let i = 0,
            t = 0;
        var r, e = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage();
        if (e)
            for (const s of e) {
                if (0 < s.DropId)
                    for (const o of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(s
                            .DropId)) o[0].ItemId === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (i +=
                        o[1], r = this.ActivityData?.GetTaskPackById(s.Id)) && r.HadReward && (t += o[1]);
                var a, n = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(s.Id);
                if (n)
                    for (const v of n)
                        if (0 < v.DropId)
                            for (const c of ConfigManager_1.ConfigManager.RewardConfig
                                    .GetDropPackagePreviewItemList(v.DropId)) c[0].ItemId ===
                                AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (i += c[1], a = this
                                    .ActivityData?.GetTaskPackById(s.Id)) && a.HadReward && (t += c[1])
            }
        return [t, i]
    }
}
exports.AnniversarySubActivityWuWuPack = AnniversarySubActivityWuWuPack;
class AnniversarySubActivityWuWuPackUiItem extends AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem {
    ChildUpdateTips() {
        var t = this.GetText(1);
        if (t && this.Data) {
            t.SetUIActive(!1);
            var r = this.Data.GetActivityData();
            if (r && r.IsUnLock()) {
                var e, a = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage();
                if (a && 0 !== a.length) {
                    let i = 0;
                    for (const n of a) {
                        if (r.IsPackUnlocked(n.Id)) {
                            if (r.GetTaskPackById(n.Id)
                                ?.HadReward && r.TargetPackIsAllRewarded(n.Id)) continue;
                            return t.SetUIActive(!0), void t.ShowTextNew("Activity_Anniversary2_04_Reward")
                        }
                        0 === i && (i = n.Id)
                    }
                    0 < i && (a = r.GetTaskPackById(i)) && !a.IsUnlock && (e = TimeUtil_1.TimeUtil
                        .GetServerTime(), 0 < a.UnlockTime - e) && (e = ConfigManager_1.ConfigManager
                        .TextConfig.GetMultiTextByKey("Activity_Anniversary2_04_Time"), a = ModelManager_1
                        .ModelManager.ActivityModel.GetRemainTimeText(a.UnlockTime, e)) && (t.SetUIActive(!
                        0), t.SetText(a))
                }
            }
        }
    }
}
exports.AnniversarySubActivityWuWuPackUiItem = AnniversarySubActivityWuWuPackUiItem;
//# sourceMappingURL=AnniversarySubActivityWuWuPack.js.map
