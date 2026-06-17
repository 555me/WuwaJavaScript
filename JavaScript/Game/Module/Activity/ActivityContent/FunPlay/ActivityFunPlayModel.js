"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityFunPlayModel = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ModelBase_1 = require("../../../../../Core/Framework/ModelBase"),
    ActivityFunPlayChallengeData_1 = require("./ActivityFunPlayChallengeData");
class ActivityFunPlayModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.bFe = void 0, this.msd = new Map, this.fsd = []
    }
    CreateChallengeData(e, a) {
        e && e.forEach((e, t) => {
            let r = this.GetChallengeData(e.e8n);
            r ? r.Phrase(e) : ((r = new ActivityFunPlayChallengeData_1.ActivityFunPlayChallengeData(a))
                .Phrase(e), r.SetIndex(t), this.msd.set(e.e8n, r), this.fsd.push(r))
        })
    }
    UpdateChallengeData(e) {
        if (e) {
            var t = this.GetChallengeData(e.e8n);
            if (t) return t.Phrase(e), t;
            Log_1.Log.CheckError() && Log_1.Log.Error("ActivityFunPlay", 87, "服务器下发的更新关卡信息的id不存在", [
                "ChallengeId", e.e8n
            ])
        }
    }
    Csd() {
        var e = Array.from(this.fsd);
        return e.sort((e, t) => {
            var r = e.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayCanReward),
                a = t.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayCanReward);
            return r !== a ? r ? -1 : 1 : r && a ? (r = e.Index, t.Index - r) : (a = e
                    .CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayRewarded)) !== t
                .CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayRewarded) ? a ? 1 : -1 : (
                    r = e.GetIsUnlock()) !== t.GetIsUnlock() ? r ? -1 : 1 : e.GetChallengeId() - t
                .GetChallengeId()
        }), e
    }
    GetAllChallengeData() {
        return this.fsd
    }
    GetChallengeData(e) {
        return this.msd.get(e)
    }
    SetCurrentChallengeData(e) {
        this.bFe = this.GetChallengeData(e)
    }
    GetCurrentChallengeData() {
        return this.bFe
    }
    GetDefaultSelectIndex() {
        var e = this.Csd();
        return 0 < e.length ? e[0].Index : 0
    }
    GetHasInternalRedDot() {
        for (const e of this.msd.values())
            if (e.GetRedPoint()) return !0;
        return !1
    }
    IsAllRewardClaimed() {
        if (0 === this.fsd.length) return !1;
        for (const e of this.fsd)
            if (!e.CheckRewardStatus(Protocol_1.Aki.Protocol.iWc.Proto_FunPlayRewarded)) return !1;
        return !0
    }
    OnClear() {
        return this.msd.clear(), !(this.fsd.length = 0)
    }
}
exports.ActivityFunPlayModel = ActivityFunPlayModel;
//# sourceMappingURL=ActivityFunPlayModel.js.map
