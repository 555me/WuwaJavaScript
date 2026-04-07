"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RacingBetsGroupMatchData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    RacingBetsLegMatchData_1 = require("./RacingBetsLegMatchData");
class RacingBetsGroupMatchData {
    constructor() {
        this.Id = 0, this.HIc = void 0, this.$Ic = [], this.kxh = 1, this.BbC = [], this.Dxc = []
    }
    Init(t) {
        this.Id = t.ZZ_, this.HIc = ConfigManager_1.ConfigManager.RacingBetsConfig.GetRacingBetsGroupMatch(this.Id), this.kxh = this.HIc.Type, this.QIc(t.tJ_), this.Dxc = t.iJ_, this.sZC(t.ISC)
    }
    Refresh(t) {
        this.Dxc = t.iJ_, this.sZC(t.ISC)
    }
    sZC(t) {
        this.BbC = [];
        for (const e of t) 1 !== (ConfigManager_1.ConfigManager.DangoConfig?.GetDangoById(e))?.Type && this.BbC.push(e)
    }
    QIc(t) {
        this.$Ic = [];
        for (const s of t) {
            var e = new RacingBetsLegMatchData_1.RacingBetsLegMatchData;
            e.Init(s, this), this.$Ic.push(e)
        }
    }
    RefreshGroupMatchResult(t) {
        this.Dxc = t.eJ_.slice(0, t.YP1)
    }
    GetLegMatchList() {
        return this.$Ic
    }
    GetPromoteDangoList() {
        return this.Dxc
    }
    get MatchType() {
        return this.kxh
    }
    get Name() {
        return this.HIc.Name
    }
    IsGroupMatchFinished() {
        for (const t of this.$Ic)
            if (!t.IsLegMatchFinished()) return !1;
        return !0
    }
    GetInGameDangoList() {
        return this.BbC
    }
    GetTimeRange() {
        let t = 0,
            e = 0;
        for (const i of this.$Ic) {
            var s = i.MatchStartTime;
            (0 === t || s < t) && (t = s), (0 === e || s > e) && (e = s)
        }
        return [t, e]
    }
}
exports.RacingBetsGroupMatchData = RacingBetsGroupMatchData;
//# sourceMappingURL=RacingBetsGroupMatchData.js.map