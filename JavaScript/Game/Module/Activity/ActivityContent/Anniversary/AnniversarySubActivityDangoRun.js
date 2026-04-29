"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityDangoRunUiItem = exports.AnniversarySubActivityDangoRun = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RacingBetsSeasonData_1 = require("../../../RacingBets/Data/RacingBetsSeasonData"),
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
            var i = t.GetCurLegMatchData();
            if (i && i.HasBetting && 0 !== i.BetDangoId)
                if (!(t.IsFinalLegMatch(i.Id) && 4 <= i.GetLegMatchState())) return (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(i.BetDangoId))?.IconSmall
        }
    }
    GetCurrentProgress() {
        let t = 0,
            i = 0;
        var r = this.ActivityId,
            r = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetRacingBetsRewardList(r);
        if (r)
            for (const y of r)
                if (1 === y.RewardType || 3 === y.RewardType)
                    for (var [a, e] of y.TargetReward) a === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && (t += e);
        if (this.ActivityData) {
            var n, s, o, v, r = this.ActivityData?.GetGroupRewardData(1),
                c = this.ActivityData?.GetGroupRewardData(3);
            for (const A of r.GetRewardDataList())
                for ([n, s] of A.RewardConfig.TargetReward) n === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && A.IsTaskReceived() && (i += s);
            for (const u of c.GetRewardDataList())
                for ([o, v] of u.RewardConfig.TargetReward) o === AnniversaryActivityData_1.PERSONAL_ITEM_CONFIG_ID && u.IsTaskReceived() && (i += v)
        }
        return [i, t]
    }
}
exports.AnniversarySubActivityDangoRun = AnniversarySubActivityDangoRun;
class AnniversarySubActivityDangoRunUiItem extends AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem {
    constructor() {
        super(...arguments), this.zCp = void 0
    }
    ChildUpdateStateInfo() {
        this.Data && this.L9C()
    }
    ChildUpdateTips() {
        this.L9C();
        var t, i = this.GetText(1);
        i && (i.SetUIActive(!1), 1 === this.Data?.GetCurrentState()) && (t = this.Data, 0 !== (t = RacingBetsSeasonData_1.RacingBetsSeasonData.GetMatchStateDisplayTextForEntranceActivityId(t.GetActivityId())).length) && (i.SetUIActive(!0), i.SetText(t))
    }
    L9C() {
        var t, i;
        this.Data && (t = this.Data) && (i = void 0 !== (t = t.GetCurrentDangoIconStr()) && 0 < t.length, this.GetItem(4)?.SetUIActive(i), this.GetTexture(5)?.SetUIActive(i), this.zCp !== t) && (this.zCp = t, this.TrySetTextureByPath(t, this.GetTexture(5)))
    }
}
exports.AnniversarySubActivityDangoRunUiItem = AnniversarySubActivityDangoRunUiItem;
//# sourceMappingURL=AnniversarySubActivityDangoRun.js.map