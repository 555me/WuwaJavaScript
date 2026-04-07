"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityWuWuPackUiItem = exports.AnniversarySubActivityWuWuPack = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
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
        let t = 0,
            i = 0;
        var r, e = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetAllTaskPackage();
        if (e)
            for (const s of e) {
                if (0 < s.DropId)
                    for (const v of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(s.DropId)) v[0].ItemId === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (t += v[1], r = this.ActivityData?.GetTaskPackById(s.Id)) && r.HadReward && (i += v[1]);
                var a, n = ConfigManager_1.ConfigManager.WuWuLogisticsConfig?.GetWeekTaskByWrapId(s.Id);
                if (n)
                    for (const o of n)
                        if (0 < o.DropId)
                            for (const c of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(o.DropId)) c[0].ItemId === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (t += c[1], a = this.ActivityData?.GetTaskPackById(s.Id)) && a.HadReward && (i += c[1])
            }
        return [i, t]
    }
}
exports.AnniversarySubActivityWuWuPack = AnniversarySubActivityWuWuPack;
class AnniversarySubActivityWuWuPackUiItem extends AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem {
    ChildUpdateTips() {
        var t, i, r = this.GetText(1);
        r && this.Data && ((t = this.Data.GetActivityData()) ? ([t, i] = ModelManager_1.ModelManager.ActivityModel.GetTimeVisibleAndRemainTime(t), r.SetUIActive(t), t && r.SetText(i)) : r.SetUIActive(!1))
    }
}
exports.AnniversarySubActivityWuWuPackUiItem = AnniversarySubActivityWuWuPackUiItem;
//# sourceMappingURL=AnniversarySubActivityWuWuPack.js.map