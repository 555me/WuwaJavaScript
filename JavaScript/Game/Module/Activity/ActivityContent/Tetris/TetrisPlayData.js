"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisGemData = exports.TetrisScoreData = exports.TetrisBoardData = exports.TetrisCellData = void 0;
const Log_1 = require("../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    TerisDefine_1 = require("./TerisDefine");
class TetrisCellData {
    constructor() {
        this.Type = 0, this.SealState = 0, this.GemType = 0, this.ColorId = 0
    }
    Reset() {
        this.Type = 0, this.SealState = 0, this.GemType = 0, this.ColorId = 0
    }
    get IsOccupied() {
        return 0 !== this.Type
    }
    get CanBeCleared() {
        return 2 !== this.Type
    }
    Clone() {
        var t = new TetrisCellData;
        return t.Type = this.Type, t.SealState = this.SealState, t.GemType = this.GemType, t.ColorId = this.ColorId, t
    }
}
exports.TetrisCellData = TetrisCellData;
class TetrisBoardData {
    constructor() {
        this.CellsInternal = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++) {
            this.CellsInternal[e] = [];
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) this.CellsInternal[e][t] = new TetrisCellData
        }
    }
    Reset() {
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) this.CellsInternal[e][t].Reset()
    }
    get Cells() {
        return this.CellsInternal
    }
    GetBoardOccupancy() {
        var s = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++) {
            s[e] = [];
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) s[e][t] = this.CellsInternal[e][t].IsOccupied
        }
        return s
    }
    CloneCells() {
        var s = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++) {
            s[e] = [];
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) s[e][t] = this.CellsInternal[e][t].Clone()
        }
        return s
    }
    RestoreFromSnapshot(s) {
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) {
                var r = s[e][t],
                    i = this.CellsInternal[e][t];
                i.Type = r.Type, i.SealState = r.SealState, i.GemType = r.GemType, i.ColorId = r.ColorId
            }
    }
}
exports.TetrisBoardData = TetrisBoardData;
class TetrisScoreData {
    constructor() {
        this.HFe = 0, this.cZg = -999, this.dZg = 0, this.PSC = 0
    }
    Reset() {
        this.HFe = 0, this.cZg = -999, this.dZg = 0, this.PSC = 0
    }
    Calculate(t, e, s) {
        if (t <= 0) return 2 <= s - this.cZg && (this.dZg = 0), 0;
        var r = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("BasicScore").BasicScore;
        if (t > r.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "消除行数没有对应的分数", ["行数", t]), 0;
        let i = r[t - 1];
        e && (i += ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("AllClear").AllClear), s - this.cZg < 2 ? this.dZg++ : this.dZg = 1, this.dZg = Math.min(ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("ComboAddation").ComboAddation.length, this.dZg), this.dZg > this.PSC && (this.PSC = this.dZg);
        r = 100 + ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("ComboAddation").ComboAddation[this.dZg - 1], i = Math.floor(i * r / 100), this.cZg = s, t = this.HFe;
        return this.HFe = Math.min(this.HFe + i, TetrisScoreData.xte), this.HFe - t
    }
    GetScore() {
        return this.HFe
    }
    AddScore(t) {
        this.HFe = Math.min(this.HFe + t, TetrisScoreData.xte)
    }
    GetComboCount() {
        return this.dZg
    }
    SetComboCount(t, e) {
        this.dZg = t, this.cZg = e, this.dZg > this.PSC && (this.PSC = this.dZg)
    }
    GetMaxComboCount() {
        return this.PSC
    }
    CreateSnapshot() {
        return {
            CurrentScore: this.HFe,
            LastClearTurn: this.cZg,
            ComboCount: this.dZg,
            MaxComboCount: this.PSC
        }
    }
    RestoreFromSnapshot(t) {
        this.HFe = Math.min(t.CurrentScore, TetrisScoreData.xte), this.cZg = t.LastClearTurn, this.dZg = t.ComboCount, this.PSC = t.MaxComboCount
    }
}(exports.TetrisScoreData = TetrisScoreData).xte = 999999;
class TetrisGemData {
    constructor() {
        this.mZg = new Map, this.fZg = [], this.gZg = new Map
    }
    Reset() {
        this.mZg.clear(), this.gZg.clear(), this.fZg = []
    }
    get CurrentGemBag() {
        return this.fZg
    }
    set CurrentGemBag(t) {
        this.fZg = t
    }
    GetCurrentGem() {
        return this.mZg
    }
    GetSpawnCount(t) {
        return this.gZg.get(t) ?? 0
    }
    SetSpawnCount(t, e) {
        this.gZg.set(t, e)
    }
    AddGem(t, e) {
        var s = this.mZg.get(t) ?? 0;
        this.mZg.set(t, s + 1)
    }
    GetGem(t) {
        return this.mZg.get(t) ?? 0
    }
    CreateSnapshot() {
        return {
            CollectedGems: new Map(this.mZg),
            CurrentGemBag: [...this.fZg],
            SpawnCounts: new Map(this.gZg)
        }
    }
    RestoreFromSnapshot(t) {
        this.mZg.clear();
        for (var [e, s] of t.CollectedGems) this.mZg.set(e, s);
        this.fZg = [...t.CurrentGemBag], this.gZg.clear();
        for (var [r, i] of t.SpawnCounts) this.gZg.set(r, i)
    }
}
exports.TetrisGemData = TetrisGemData;
//# sourceMappingURL=TetrisPlayData.js.map