"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisGemData = exports.TetrisScoreData = exports.TetrisBoardData = exports.TetrisCellData = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
TerisDefine_1 = require("./TerisDefine");
class TetrisCellData
{

    constructor()
    {

        this.Type = 0;
        this.SealState = 0;
        this.GemType = 0;
        this.ColorId = 0
    }
    Reset()
    {

        this.Type = 0;
        this.SealState = 0;
        this.GemType = 0;
        this.ColorId = 0
    }
    get IsOccupied()
    {

        return 0 !== this.Type
    }
    get CanBeCleared()
    {

        return 2 !== this.Type
    }
    Clone()
    {

        var t = new TetrisCellData;
        return t.Type = this.Type;
        t.SealState = this.SealState;
        t.GemType = this.GemType;
        t.ColorId = this.ColorId, t
    }
}
exports.TetrisCellData = TetrisCellData;
class TetrisBoardData
{

    constructor()
    {

        this.CellsInternal = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
        {

            this.CellsInternal[e] = [];
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) this.CellsInternal[e][t] = new TetrisCellData
        }
    }
    Reset()
    {

        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) this.CellsInternal[e][t].Reset()
    }
    get Cells()
    {

        return this.CellsInternal
    }
    GetBoardOccupancy()
    {

        var s = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
        {

            s[e] = [];
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) s[e][t] = this.CellsInternal[e][t].IsOccupied
        }
        return s
    }
    CloneCells()
    {

        var s = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
        {

            s[e] = [];
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) s[e][t] = this.CellsInternal[e][t].Clone()
        }
        return s
    }
    RestoreFromSnapshot(s)
    {

        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
            {

                var r = s[e][t];
                i = this.CellsInternal[e][t];
                i.Type = r.Type;
                i.SealState = r.SealState;
                i.GemType = r.GemType;
                i.ColorId = r.ColorId
            }
    }
}
exports.TetrisBoardData = TetrisBoardData;
class TetrisScoreData
{

    constructor()
    {

        this.HFe = 0;
        this.keC = -999;
        this.qeC = 0;
        this.CkC = 0
    }
    Reset()
    {

        this.HFe = 0;
        this.keC = -999;
        this.qeC = 0;
        this.CkC = 0
    }
    Calculate(t, e, s)
    {

        if (t <= 0) return 2 <= s - this.keC && (this.qeC = 0), 0;
        var r = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("BasicScore").BasicScore;
        if (t > r.length) return Log_1.Log.CheckError() && Log_1.Log.Error("Log", 99, "消除行数没有对应的分数", ["行数", t]), 0;
        let i = r[t - 1];
        e && (i += ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("AllClear").AllClear), s - this.keC < 2 ? this.qeC++ : this.qeC = 1;
        this.qeC = Math.min(ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("ComboAddation").ComboAddation.length; this.qeC);
        this.qeC > this.CkC && (this.CkC = this.qeC);
        r = 100 + ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetSetting("ComboAddation").ComboAddation[this.qeC - 1];
        i = Math.floor(i * r / 100);
        this.keC = s;
        t = this.HFe;
        return this.HFe = Math.min(this.HFe + i, TetrisScoreData.xte);
        this.HFe - t
    }
    GetScore()
    {

        return this.HFe
    }
    AddScore(t)
    {

        this.HFe = Math.min(this.HFe + t, TetrisScoreData.xte)
    }
    GetComboCount()
    {

        return this.qeC
    }
    SetComboCount(t, e)
    {

        this.qeC = t;
        this.keC = e;
        this.qeC > this.CkC && (this.CkC = this.qeC)
    }
    GetMaxComboCount()
    {

        return this.CkC
    }
    CreateSnapshot()
    {

        return {

            CurrentScore: this.HFe,
            LastClearTurn: this.keC,
            ComboCount: this.qeC,
            MaxComboCount: this.CkC
        }
    }
    RestoreFromSnapshot(t)
    {

        this.HFe = Math.min(t.CurrentScore, TetrisScoreData.xte);
        this.keC = t.LastClearTurn;
        this.qeC = t.ComboCount;
        this.CkC = t.MaxComboCount
    }
}(exports.TetrisScoreData = TetrisScoreData).xte = 999999;
class TetrisGemData
{

    constructor()
    {

        this.OeC = new Map;
        this.GeC = [];
        this.FeC = new Map
    }
    Reset()
    {

        this.OeC.clear();
        this.FeC.clear();
        this.GeC = []
    }
    get CurrentGemBag()
    {

        return this.GeC
    }
    set CurrentGemBag(t)
    {

        this.GeC = t
    }
    GetCurrentGem()
    {

        return this.OeC
    }
    GetSpawnCount(t)
    {

        return this.FeC.get(t) ?? 0
    }
    SetSpawnCount(t, e)
    {

        this.FeC.set(t, e)
    }
    AddGem(t, e)
    {

        var s = this.OeC.get(t) ?? 0;
        this.OeC.set(t, s + 1)
    }
    GetGem(t)
    {

        return this.OeC.get(t) ?? 0
    }
    CreateSnapshot()
    {

        return {

            CollectedGems: new Map(this.OeC),
            CurrentGemBag: [...this.GeC],
            SpawnCounts: new Map(this.FeC)
        }
    }
    RestoreFromSnapshot(t)
    {

        this.OeC.clear();
        for (var [e, s] of t.CollectedGems) this.OeC.set(e, s);
        this.GeC = [...t.CurrentGemBag];
        this.FeC.clear();
        for (var [r, i] of t.SpawnCounts) this.FeC.set(r, i)
    }
}
exports.TetrisGemData = TetrisGemData;
//# sourceMappingURL=TetrisPlayData.js.map
