"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversarySubActivityDangoRunUiItem = exports.AnniversarySubActivityDangoRun = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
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
            var r = t.GetCurLegMatchData();
            if (r && r.HasBetting && 0 !== r.BetDangoId)
                if (!(t.IsFinalLegMatch(r.Id) && 4 <= r.GetLegMatchState())) return (ConfigManager_1
                        .ConfigManager.DangoConfig?.GetDangoById(r.BetDangoId))
                    ?.IconSmall
        }
    }
    GetCurrentProgress() {
        let t = 0,
            r = 0;
        var i = this.ActivityId,
            i = ConfigManager_1.ConfigManager.RacingBetsConfig?.GetRacingBetsRewardList(i);
        if (i)
            for (const u of i)
                if (1 === u.RewardType || 3 === u.RewardType)
                    for (var [e, a] of u.TargetReward) e === AnniversaryActivityData_1
                        .PERSONAL_ITEM_CONFIG_ID && (t += a);
        i = this.ActivityData;
        if (!i || i.CheckIfClose()) c = this.mL0(), r = Math.max(0, Math.min(c, t)), Log_1.Log.CheckDebug() &&
            Log_1.Log.Debug("Activity", 95, "[团子活动分数] 走兜底分支", ["hasActivityData", !!i], ["rawCount", c], [
                "curCount", r
            ], ["totalCount", t]);
        else {
            var n, o, s, v, c = i.GetGroupRewardData(1),
                i = i.GetGroupRewardData(3);
            for (const y of c.GetRewardDataList())
                for ([n, o] of y.RewardConfig.TargetReward) n === AnniversaryActivityData_1
                    .PERSONAL_ITEM_CONFIG_ID && y.IsTaskReceived() && (r += o);
            for (const A of i.GetRewardDataList())
                for ([s, v] of A.RewardConfig.TargetReward) s === AnniversaryActivityData_1
                    .PERSONAL_ITEM_CONFIG_ID && A.IsTaskReceived() && (r += v)
        }
        return [r, t]
    }
    mL0() {
        var t = ModelManager_1.ModelManager.ActivityModel?.GetActivitiesByType(Protocol_1.Aki.Protocol.uks
            .Proto_AnniversaryTheme);
        if (!t || 0 === t.length) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95,
            "[团子活动分数] 找不到周年庆活动数据"), 0;
        var r = t[0],
            t = r.GetPersonalCurProgress();
        let i = 0;
        for (const n of [1, 2, 3]) {
            var e = r.GetTargetSubActivityData(n);
            e && ([e] = e.GetCurrentProgress(), i += e)
        }
        var a = t - i;
        return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Activity", 95, "[团子活动分数] 周年总分扣除其他子活动", ["totalScore",
            t
        ], ["othersCount", i], ["remainder", a]), a
    }
}
exports.AnniversarySubActivityDangoRun = AnniversarySubActivityDangoRun;
class AnniversarySubActivityDangoRunUiItem extends AnniversaryActivityEnterItem_1.AnniversaryActivityEnterItem {
    constructor() {
        super(...arguments), this.vXp = void 0
    }
    ChildUpdateStateInfo() {
        this.Data && this.MQC()
    }
    ChildUpdateTips() {
        this.MQC();
        var t, r = this.GetText(1);
        r && (r.SetUIActive(!1), 1 === this.Data?.GetCurrentState()) && (t = this.Data, 0 !== (t =
                RacingBetsSeasonData_1.RacingBetsSeasonData.GetMatchStateDisplayTextForEntranceActivityId(t
                    .GetActivityId()))
            .length) && (r.SetUIActive(!0), r.SetText(t))
    }
    MQC() {
        var t, r;
        this.Data && (t = this.Data) && (r = void 0 !== (t = t.GetCurrentDangoIconStr()) && 0 < t.length, this
            .GetItem(4)
            ?.SetUIActive(r), this.GetTexture(5)
            ?.SetUIActive(r), this.vXp !== t) && (this.vXp = t, this.TrySetTextureByPath(t, this.GetTexture(
            5)))
    }
}
exports.AnniversarySubActivityDangoRunUiItem = AnniversarySubActivityDangoRunUiItem;
//# sourceMappingURL=AnniversarySubActivityDangoRun.js.map
