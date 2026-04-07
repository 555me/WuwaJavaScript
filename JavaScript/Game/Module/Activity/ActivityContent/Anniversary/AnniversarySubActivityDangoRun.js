"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityDangoRunUiItem = exports.AnniversarySubActivityDangoRun = void 0;
const StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    DangoManager_1 = require("../../../Dango/DangoLogic/DangoManager"),
    AnniversaryActivityData_1 = require("./AnniversaryActivityData"),
    AnniversarySubActivityDataBase_1 = require("./AnniversarySubActivityDataBase"),
    AnniversaryActivityEnterItem_1 = require("./Item/AnniversaryActivityEnterItem");
class AnniversarySubActivityDangoRun extends AnniversarySubActivityDataBase_1.AnniversarySubActivityDataBase {
    constructor() {
        super(...arguments), this.gV_ = void 0
    }
    get ActivityData() {
        return this.gV_ || (this.gV_ = this.GetActivityData()), this.gV_
    }
    GetCurrentDangoIconStr() {
        var t = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData();
        if (t) {
            t = t.GetCurLegMatchData();
            if (t && t.HasBetting && 0 !== t.BetDangoId) return DangoManager_1.DangoManager.GetDangoData(t.BetDangoId)?.Icon
        }
    }
    GetCurrentProgress() {
        let t = 0,
            i = 0;
        if (this.ActivityData) {
            var r, e, n, a, s = this.ActivityData?.GetGroupRewardData(1),
                o = this.ActivityData?.GetGroupRewardData(3);
            for (const v of s.GetRewardDataList())
                for ([r, e] of v.RewardConfig.TargetReward) r === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (t += e, v.CanReceiveReward()) && (i += e);
            for (const g of o.GetRewardDataList())
                for ([n, a] of g.RewardConfig.TargetReward) n === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (t += a, g.CanReceiveReward()) && (i += a)
        }
        return [i, t]
    }
}
exports.AnniversarySubActivityDangoRun = AnniversarySubActivityDangoRun;
class AnniversarySubActivityDangoRunUiItem extends AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem {
    ChildUpdateStateInfo() {
        this.Data && this.L9C()
    }
    ChildUpdateTips() {
        var t, i, r = this.GetText(1);
        r && (r.SetUIActive(!1), t = (i = ModelManager_1.ModelManager.RacingBetsModel.GetRacingBetsSeasonData())?.GetCurLegMatchData(), i) && t && ((i = t.GetLegRemindTime()) <= 0 || (t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat3(i).CountDownText ?? "") && 0 !== t.length && (r.SetUIActive(!0), i = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("Activity_Anniversary2_02_Time"), r.SetText(StringUtils_1.StringUtils.Format(i, t))))
    }
    L9C() {
        var t, i;
        this.Data && (t = this.Data) && (i = void 0 !== (t = t.GetCurrentDangoIconStr()) && 0 < t.length, this.GetItem(4)?.SetUIActive(i), this.TrySetTextureByPath(t, this.GetTexture(5)))
    }
}
exports.AnniversarySubActivityDangoRunUiItem = AnniversarySubActivityDangoRunUiItem;
//# sourceMappingURL=AnniversarySubActivityDangoRun.js.map