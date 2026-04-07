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
        this.HFe = 0, this.RZg = -999, this.bZg = 0, this.PUC = 0
    }
    Reset() {
        this.HFe = 0, this.RZg = -999, this.bZg = 0, this.PUC = 0
    }
    Calculate(t, e, s) {
        if (t <= 0) return 2 <= s - this.RZg && (this.bZg = 0), 0;
        var r = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("BasicScore").BasicScore;
        if (t > r.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "消除行数没有对应的分数", ["行数", t]), 0;
        let i = r[t - 1];
        e && (i += ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("AllClear").AllClear), s - this.RZg < 2 ? this.bZg++ : this.bZg = 1, this.bZg = Math.min(ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("ComboAddation").ComboAddation.length, this.bZg), this.bZg > this.PUC && (this.PUC = this.bZg);
        r = 100 + ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("ComboAddation").ComboAddation[this.bZg - 1], i = Math.floor(i * r / 100), this.RZg = s, t = this.HFe;
        return this.HFe = Math.min(this.HFe + i, TetrisScoreData.xte), this.HFe - t
    }
    GetScore() {
        return this.HFe
    }
    AddScore(t) {
        this.HFe = Math.min(this.HFe + t, TetrisScoreData.xte)
    }
    GetComboCount() {
        return this.bZg
    }
    SetComboCount(t, e) {
        this.bZg = t, this.RZg = e, this.bZg > this.PUC && (this.PUC = this.bZg)
    }
    GetMaxComboCount() {
        return this.PUC
    }
    CreateSnapshot() {
        return {
            CurrentScore: this.HFe,
            LastClearTurn: this.RZg,
            ComboCount: this.bZg,
            MaxComboCount: this.PUC
        }
    }
    RestoreFromSnapshot(t) {
        this.HFe = Math.min(t.CurrentScore, TetrisScoreData.xte), this.RZg = t.LastClearTurn, this.bZg = t.ComboCount, this.PUC = t.MaxComboCount
    }
}(exports.TetrisScoreData = TetrisScoreData).xte = 999999;
class TetrisGemData {
    constructor() {
        this.LZg = new Map, this.wZg = [], this.PZg = new Map
    }
    Reset() {
        this.LZg.clear(), this.PZg.clear(), this.wZg = []
    }
    get CurrentGemBag() {
        return this.wZg
    }
    set CurrentGemBag(t) {
        this.wZg = t
    }
    GetCurrentGem() {
        return this.LZg
    }
    GetSpawnCount(t) {
        return this.PZg.get(t) ?? 0
    }
    SetSpawnCount(t, e) {
        this.PZg.set(t, e)
    }
    AddGem(t, e) {
        var s = this.LZg.get(t) ?? 0;
        this.LZg.set(t, s + 1)
    }
    GetGem(t) {
        return this.LZg.get(t) ?? 0
    }
    CreateSnapshot() {
        return {
            CollectedGems: new Map(this.LZg),
            CurrentGemBag: [...this.wZg],
            SpawnCounts: new Map(this.PZg)
        }
    }
    RestoreFromSnapshot(t) {
        this.LZg.clear();
        for (var [e, s] of t.CollectedGems) this.LZg.set(e, s);
        this.wZg = [...t.CurrentGemBag], this.PZg.clear();
        for (var [r, i] of t.SpawnCounts) this.PZg.set(r, i)
    }
}
exports.TetrisGemData = TetrisGemData;
//# sourceMappingURL=TetrisPlayData.js.map