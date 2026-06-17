"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFunPlayChallengeData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    ActivityFunPlayData_1 = require("./ActivityFunPlayData"),
    LOCKKEY = 10;
class ActivityFunPlayChallengeData extends ActivityData_1.ActivityExData {
    constructor() {
        super(...arguments), this.hyc = 0, this.Gol = 0, this.hsd = Protocol_1.Aki.Protocol.iWc
            .Proto_FunPlayCanNoReward, this.Lo = void 0, this.lsd = [], this._be = 0, this.Index = -1
    }
    Phrase(t) {
        this.hyc = t.e8n, this.Lo = ConfigManager_1.ConfigManager.ActivityFunPlayConfig
            .GetFunPlayActivityChallenge(this.hyc), this.Gol = Number(MathUtils_1.MathUtils.LongToBigInt(t
            .yzs)) / 1e3, this.hsd = t.Y$c, this.lsd.length = 0;
        for (const i of t.mnd) {
            var e = ConfigManager_1.ConfigManager.ActivityFunPlayConfig.GetFunPlaySharpComment(i);
            e && this.lsd.push(e)
        }
        this.lsd.sort((t, e) => t.VarPriority - e.VarPriority), this._be = Number(MathUtils_1.MathUtils
            .LongToBigInt(t.rvs)), this._sd(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshActivityFunPlayRedDot, this.hyc), this.RefreshActivityRedPoint()
    }
    SetIndex(t) {
        this.Index = t
    }
    GetTitle() {
        return this.Lo ? this.Lo.Title : (Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 87,
            "找不到对应的趣味活动挑战配置", ["ChallengeId", this.hyc]), "")
    }
    GetDesc() {
        return this.Lo ? this.Lo.Desc : (Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 87,
            "找不到对应的趣味活动挑战配置", ["ChallengeId", this.hyc]), "")
    }
    GetTabTitle() {
        return this.Lo ? this.Lo.TabTitle : (Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 87,
            "找不到对应的趣味活动挑战配置", ["ChallengeId", this.hyc]), "")
    }
    GetBackgroundTexturePath() {
        return this.Lo ? this.Lo.BackGroundTexture : (Log_1.Log.CheckError() && Log_1.Log.Error(
            "ActivityFunPlay", 87, "找不到对应的趣味活动挑战配置", ["ChallengeId", this.hyc]), "")
    }
    GetIsUnlock() {
        return TimeUtil_1.TimeUtil.GetServerTime() >= this.Gol
    }
    GetLeftTimeText() {
        var t = TimeUtil_1.TimeUtil.GetServerTime(),
            t = Math.max(this.Gol - t, 1);
        return TimeUtil_1.TimeUtil.GetRemainTimeDataFormat(t)
            .CountDownText ?? ""
    }
    CheckRewardStatus(t) {
        return this.hsd === t
    }
    GetSharpComments() {
        return this.lsd
    }
    GetChallengeId() {
        return this.hyc
    }
    GetFinishTime() {
        return TimeUtil_1.TimeUtil.DateFormat6String(this._be)
    }
    GetUnlockTime() {
        return this.Gol
    }
    GetPreviewReward() {
        if (this.Lo) {
            var t, e, i = [];
            for ([t, e] of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackage(this.Lo.RewardId)
                .DropPreview) {
                var r = [{
                    IncId: 0,
                    ItemId: t
                }, e];
                i.push(r)
            }
            return i
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 87, "找不到对应的趣味活动挑战配置", ["ChallengeId", this
            .hyc
        ])
    }
    GetRedPoint() {
        return !!this.usd() || !!this.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayCanReward)
    }
    usd() {
        return !!this.GetIsUnlock() && 1 === this.csd()
    }
    _sd() {
        var t = this.GetIsUnlock(),
            e = this.csd();
        t ? 1 === e && (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.ActivityId, 0,
                ActivityFunPlayData_1.CLICKQUESTKEY, 0, 0), this.RefreshActivityRedPoint()) : -1 === e &&
            ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.ActivityId, this.hyc, LOCKKEY, 0, 1)
    }
    csd() {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityCacheData(this.ActivityId, -1, this.hyc,
            LOCKKEY, 0)
    }
    RefreshUnlockRedDot() {
        this.GetIsUnlock() && (ModelManager_1.ModelManager.ActivityModel.SaveActivityData(this.ActivityId, this
            .hyc, LOCKKEY, 0, 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshActivityFunPlayRedDot, this.hyc), this.RefreshActivityRedPoint())
    }
}
exports.ActivityFunPlayChallengeData = ActivityFunPlayChallengeData;
//# sourceMappingURL=ActivityFunPlayChallengeData.js.map
