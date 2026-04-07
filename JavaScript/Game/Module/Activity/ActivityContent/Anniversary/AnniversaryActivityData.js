"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.AnniversaryActivityData = exports.PERSONAL_ITEM_CONFIG_ID = void 0;
const TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    ActivityData_1 = require("../../ActivityData"),
    AnniversarySubActivityAnniversaryGift_1 = require("./AnniversarySubActivityAnniversaryGift"),
    AnniversarySubActivityDangoRun_1 = require("./AnniversarySubActivityDangoRun"),
    AnniversarySubActivityPinball_1 = require("./AnniversarySubActivityPinball"),
    AnniversarySubActivityWuWuPack_1 = require("./AnniversarySubActivityWuWuPack");
exports.PERSONAL_ITEM_CONFIG_ID = 74;
class AnniversaryActivityData extends ActivityData_1.ActivityBaseData {
    constructor() {
        super(...arguments), this.VFC = new Map, this.HFC = [], this.jFC = []
    }
    PhraseEx(r) {
        r && r.YUC && (this.HFC = r.YUC?.JUC ?? [], this.jFC = r.YUC?.ZUC ?? []), this.$FC()
    }
    $FC() {
        this.VFC?.clear();
        var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetAnniversaryEntranceAll();
        if (r)
            for (const e of r) {
                var t = e.Id;
                let r = void 0;
                switch (t) {
                    case 2:
                        r = new AnniversarySubActivityPinball_1.AnniversarySubActivityPinball(t);
                        break;
                    case 4:
                        r = new AnniversarySubActivityDangoRun_1.AnniversarySubActivityDangoRun(t);
                        break;
                    case 1:
                        r = new AnniversarySubActivityAnniversaryGift_1.AnniversarySubActivityAnniversaryGift(t);
                        break;
                    case 3:
                        r = new AnniversarySubActivityWuWuPack_1.AnniversarySubActivityWuWuPack(t)
                }
                r && this.VFC.set(t, r)
            }
    }
    GetTargetSubActivityData(r) {
        if (this.VFC?.has(r)) return this.VFC.get(r)
    }
    UpdatePersonalRewardIds(r) {
        for (const t of r) this.HFC.includes(t) || this.HFC.push(t)
    }
    UpdateWorldRewardIds(r) {
        for (const t of r) this.jFC.includes(t) || this.jFC.push(t)
    }
    GetWorldRewardIds() {
        return this.jFC
    }
    GetPersonalRewardIds() {
        return this.HFC
    }
    GetPersonalCurProgress() {
        return ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(exports.PERSONAL_ITEM_CONFIG_ID)
    }
    GetWorldCurProgressId() {
        var r = this.BeginOpenTime;
        if (r <= 0) return 0;
        var t = TimeUtil_1.TimeUtil.GetServerTime();
        if (t <= r) return 0;
        var e = Math.floor((t - r) / TimeUtil_1.TimeUtil.OneDaySeconds) + 1,
            i = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveAll();
        if (!i || 0 === i.length) return 0;
        var a = this.GetPersonalCurProgress();
        let n = 0;
        for (let r = i.length - 1; 0 <= r; r--) {
            var s = i[r];
            if (s.OpenDay <= e && a >= s.PersonalScore) {
                n = s.Id;
                break
            }
        }
        return n
    }
    GetWorldCanReceiveRewardIds() {
        var r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetWorldProgressCurveHadReward(),
            t = [],
            e = this.GetWorldCurProgressId();
        for (const i of r) e >= i.Id && !this.jFC.includes(i.Id) && t.push(i.Id);
        return t
    }
    GetPersonalCanReceiveRewardIds() {
        var r = [];
        for (const t of ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveAll()) this.TargetPersonalCanReceive(t.Id) && r.push(t.Id);
        return r
    }
    TargetPersonalCanReceive(r) {
        var t, r = ConfigManager_1.ConfigManager.AnniversaryActivityConfig.GetPersonProgressCurveById(r);
        return !!r && (t = this.GetPersonalCurProgress(), 0 < r.DropId) && t >= r.Progress && !this.HFC.includes(r.Id)
    }
    GetExDataRedPointShowState() {
        if (this.VFC)
            for (const t of this.VFC.values()) {
                var r = t.GetActivityData();
                if (r && r.RedPointShowState) return !0
            }
        return !1
    }
    GetExDataFinishShowState() {
        if (!this.VFC || 0 === this.VFC.size) return !1;
        if (this.VFC)
            for (const t of this.VFC.values()) {
                var r = t.GetActivityData();
                return r && !r.FinishSinkState ? !1 : !0
            }
        return !0
    }
}
exports.AnniversaryActivityData = AnniversaryActivityData;
//# sourceMappingURL=AnniversaryActivityData.js.map