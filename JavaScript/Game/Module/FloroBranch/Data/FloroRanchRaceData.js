"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchRaceData = void 0;
class FloroRanchRaceData {
    constructor(t) {
        this.Lo = void 0, this.P4e = !0, this.Qmu = 0, this.Lo = t
    }
    UpdateUnLockState(t) {
        this.P4e = t
    }
    get IsUnLock() {
        return this.P4e
    }
    set ConditionId(t) {
        this.Qmu = t
    }
    get ConditionId() {
        return this.Qmu
    }
    get Id() {
        return this.Lo.Id
    }
    GetRaceName() {
        return this.Lo.Name
    }
    get Icon() {
        return this.Lo.Icon
    }
    get SmallIcon() {
        return this.Lo.SmallIcon
    }
    GetDesc() {
        return this.Lo.Description
    }
    get IsCommon() {
        return this.Lo.IsCommon
    }
}
exports.FloroRanchRaceData = FloroRanchRaceData;
//# sourceMappingURL=FloroRanchRaceData.js.map