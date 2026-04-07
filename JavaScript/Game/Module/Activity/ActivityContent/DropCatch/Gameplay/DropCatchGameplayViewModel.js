"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayViewModel = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class DropCatchGameplayViewModel {
    constructor() {
        this.BWg = 0, this.IIn = 0, this.kWg = new Map, this.qWg = [], this.v3C = "", this.y3C = 0, this.S3C = 0
    }
    GetCurGameplayId() {
        return this.BWg
    }
    SetCurGameplayId(t) {
        this.BWg = t, this.qWg.length = 0;
        t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(t);
        if (t)
            for (const e of t.RewardIds) this.qWg.push(ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchRewardById(e)?.Score ?? 0)
    }
    AddScore(t) {
        this.IIn += t
    }
    GetCurScore() {
        return this.IIn
    }
    GetDropItemRecord() {
        return this.kWg
    }
    AddDropItemRecord(t) {
        var e = this.kWg.get(t) ?? 0;
        this.kWg.set(t, ++e)
    }
    GetScoreLevels() {
        return this.qWg
    }
    GetGameplayTimeStamp() {
        return this.v3C
    }
    SetGameplayTimeStamp(t) {
        this.v3C = t
    }
    AddSkillTimes() {
        this.y3C++
    }
    GetSkillTimes() {
        return this.y3C
    }
    AddAddTime(t) {
        this.S3C += t
    }
    GetAddTime() {
        return this.S3C
    }
    Reset() {
        this.IIn = 0, this.kWg.clear(), this.v3C = "", this.y3C = 0, this.S3C = 0
    }
}
exports.DropCatchGameplayViewModel = DropCatchGameplayViewModel;
//# sourceMappingURL=DropCatchGameplayViewModel.js.map