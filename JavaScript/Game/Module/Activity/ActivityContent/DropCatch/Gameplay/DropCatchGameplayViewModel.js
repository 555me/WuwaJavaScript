"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayViewModel = void 0;
const ConfigManager_1 = require("../../../../../Manager/ConfigManager");
class DropCatchGameplayViewModel {
    constructor() {
        this.Y$g = 0, this.IIn = 0, this.J$g = new Map, this.z$g = [], this.WEC = "", this.KEC = 0, this.QEC = 0
    }
    GetCurGameplayId() {
        return this.Y$g
    }
    SetCurGameplayId(t) {
        this.Y$g = t, this.z$g.length = 0;
        t = ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchGameplayById(t);
        if (t)
            for (const e of t.RewardIds) this.z$g.push(ConfigManager_1.ConfigManager.DropCatchConfig?.GetDropCatchRewardById(e)?.Score ?? 0)
    }
    AddScore(t) {
        this.IIn += t
    }
    GetCurScore() {
        return this.IIn
    }
    GetDropItemRecord() {
        return this.J$g
    }
    AddDropItemRecord(t) {
        var e = this.J$g.get(t) ?? 0;
        this.J$g.set(t, ++e)
    }
    GetScoreLevels() {
        return this.z$g
    }
    GetGameplayTimeStamp() {
        return this.WEC
    }
    SetGameplayTimeStamp(t) {
        this.WEC = t
    }
    AddSkillTimes() {
        this.KEC++
    }
    GetSkillTimes() {
        return this.KEC
    }
    AddAddTime(t) {
        this.QEC += t
    }
    GetAddTime() {
        return this.QEC
    }
    Reset() {
        this.IIn = 0, this.J$g.clear(), this.WEC = "", this.KEC = 0, this.QEC = 0
    }
}
exports.DropCatchGameplayViewModel = DropCatchGameplayViewModel;
//# sourceMappingURL=DropCatchGameplayViewModel.js.map