"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisPlayController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    LogReportController_1 = require("../../../LogReport/LogReportController"),
    LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    ActivityTetrisController_1 = require("./Activity/ActivityTetrisController"),
    TerisDefine_1 = require("./TerisDefine"),
    TetrisController_1 = require("./TetrisController"),
    TetrisPlayData_1 = require("./TetrisPlayData"),
    TetrisUtils_1 = require("./TetrisUtils");
class TetrisPlayController {
    constructor() {
        this.jzg = new TetrisPlayData_1.TetrisBoardData, this.$zg = new TetrisPlayData_1.TetrisScoreData, this.Wzg = new TetrisPlayData_1.TetrisGemData, this.Kzg = [], this.HandShapes = [], this.CurrentLevelConfig = void 0, this.IsGameOver = !1, this.CurrentRoundIndex = 0, this.XGg = 0, this.CurrentDifficulty = 0, this.ydC = 0, this.SdC = void 0, this.SSC = 0, this.sRC = "", this.MSC = 0, this.ESC = "", this.ISC = "", this.pQu = 0, this.mpC = !1, this.OnDataUpdate = void 0, this.OnCombo = void 0, this.OnRefillHandShapes = void 0, this.OnPlaceAnimation = void 0, this.OnRemoveAnimation = void 0, this.OnCleanAnimation = void 0, this.OnLoseBoardAnimation = void 0
    }
    InitLevel(t) {
        this.SSC = Date.now(), this.aRC(), this.MSC = 0, this.ESC = "", this.ISC = "", this.pQu = 1, this.CurrentRoundIndex = 1, this.gAf(t), this.CVc(t), this.Qzg(), this.SendStartLogData()
    }
    ResetLevel(t) {
        this.SSC = Date.now(), this.aRC(), this.MSC = 0, this.ESC = "", this.ISC = "", this.pQu = 1, this.CurrentRoundIndex = 1, this.jzg.Reset(), this.$zg.Reset(), this.Wzg.Reset(), this.HandShapes = [], this.IsGameOver = !1, this.ydC = 0, this.SdC = void 0, this.CVc(t), this.SendStartLogData()
    }
    gAf(t) {
        this.CurrentLevelConfig = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(t)
    }
    GetCurrentConfig() {
        return this.CurrentLevelConfig
    }
    GetGameMode() {
        return TetrisUtils_1.TetrisUtils.CheckLevelMode(this.CurrentLevelConfig)
    }
    GetCurrentTarget() {
        return this.CurrentLevelConfig.TargetResults[this.CurrentDifficulty].MapIntInt
    }
    GetCurrentTargetRecord() {
        var t, i, e = {};
        for ([t, i] of this.GetCurrentTarget()) e[t.toString()] = i;
        return e
    }
    OnPlayerDropShape(t, i, e) {
        var r, s;
        this.IsGameOver || this.mpC || (r = this.HandShapes[t]) && this.CanPlaceShape(r.Offsets, i, e) && (this.PlaceShape(r, i, e), this.MSC++, s = r.Offsets.length, this.HandShapes[t] = void 0, this.Xzg(s), this.dEC(), this.NotifyUi(), t = r.Offsets.map(t => ({
            Row: i + t.Row,
            Column: e + t.Column
        })), this.OnPlaceAnimation?.(t, () => {
            this.UpdateGameState(), this.CurrentRoundIndex++
        }))
    }
    Xzg(t) {
        var i = this.CheckAndClear(),
            e = this.IsBoardEmpty(),
            r = this.Calculate(i.Lines, e, this.CurrentRoundIndex);
        const s = new Map;
        if (0 < i.CollectedGems.length && i.CollectedGems.forEach(t => {
                this.Wzg.AddGem(t, 1);
                var i = s.get(t) ?? 0;
                s.set(t, i + 1)
            }), 0 < i.Lines && this.OnCombo) {
            var o, h, n = this.$zg.GetComboCount(),
                a = i.ClearedRows.length + i.ClearedCols.length,
                l = [];
            for ([o, h] of s) l.push({
                GemId: o,
                GetGemCount: h
            });
            a = {
                ClearedLines: a,
                IsBoardEmpty: e,
                ComboCount: n,
                Score: r,
                GemList: l,
                ClearedRows: i.ClearedRows,
                ClearedCols: i.ClearedCols,
                GameMode: this.GetGameMode()
            };
            this.OnCombo(a)
        }
        if ((0 < i.ClearedPositions.length || 0 < i.SealChangePositions.length) && this.OnRemoveAnimation) {
            this.mpC = !0;
            const _ = e && void 0 !== this.OnCleanAnimation;
            this.OnRemoveAnimation(i.ClearedPositions, i.SealChangePositions, i.ClearedRows, i.ClearedCols, _, () => {
                _ ? this.OnCleanAnimation?.(() => {
                    this.mpC = !1
                }) : this.mpC = !1
            })
        }
    }
    UpdateGameState() {
        this.Jzg() ? (this.IsGameOver = !0, this.OnGameWin(), this.SendResultLogData(1)) : this.Zzg() && (this.IsGameOver = !0, this.eZg())
    }
    dEC() {
        this.HandShapes.every(t => void 0 === t) && (this.pQu++, this.RefillHandShapes(), this.OnRefillHandShapes?.())
    }
    RefillHandShapes() {
        this.HandShapes = this.GenerateBlocks(this.CurrentLevelConfig.BlockNum);
        var t = this.TSC(this.HandShapes);
        "" === this.ESC && (this.ESC = t), this.ISC = t, this.MdC(), this.SendRoundLogData()
    }
    MdC() {
        this.SdC = {
            BoardCells: this.jzg.CloneCells(),
            HandShapes: this.EdC(),
            ScoreSnapshot: this.$zg.CreateSnapshot(),
            GemSnapshot: this.Wzg.CreateSnapshot(),
            CurrentRoundIndex: this.CurrentRoundIndex,
            CurrentStageIndex: this.pQu,
            PlaceCount: this.MSC
        }
    }
    EdC() {
        return this.HandShapes.map(t => {
            if (void 0 !== t) return {
                ConfigId: t.ConfigId,
                Offsets: t.Offsets.map(t => ({
                    Row: t.Row,
                    Column: t.Column
                })),
                ColorId: t.ColorId,
                GemType: t.GemType,
                GemFill: t.GemFill,
                GemOffSet: t.GemOffSet
            }
        })
    }
    Jzg() {
        if (this.CurrentLevelConfig) {
            var t, i, e = this.GetGameMode();
            if (1 === e) return this.GetCurrentScore() >= this.GetCurrentTarget().get(0);
            if (2 === e) {
                for ([t, i] of this.GetCurrentTarget())
                    if (this.Wzg.GetGem(t) < i) return !1;
                return !0
            }
        }
        return !1
    }
    Zzg() {
        for (const e of this.HandShapes)
            if (void 0 !== e)
                for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
                    for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                        if (this.CanPlaceShape(e.Offsets, i, t)) return !1;
        return !0
    }
    NotifyUi(t = !1, i = !1) {
        this.OnDataUpdate && this.OnDataUpdate(t, i)
    }
    GetGridModel() {
        return this.jzg
    }
    GetHandShapes() {
        return this.HandShapes
    }
    eZg() {
        this.IdC() ? this.TdC() : (this.mEC(), this.OnLoseBoardAnimation?.(() => {
            this.XGg++, 3 === this.GetGameMode() ? UiManager_1.UiManager.OpenView("TetrisTipsEndLessEndView", this.$zg.GetScore()) : UiManager_1.UiManager.OpenView("TetrisTipsLoseView")
        }))
    }
    mEC() {
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) {
                var e = this.jzg.Cells[i][t];
                e.Reset(), e.ColorId = 7
            }
    }
    OnLoseReset() {
        this.pbg(), this.DoResetTetris()
    }
    OnGameWin() {
        this.iIC(this.GenRequestMsg())
    }
    OnGameWinQuickComplete() {
        this.iIC(this.GenRequestMsgWithTargetResult())
    }
    iIC(t) {
        const i = this.CurrentLevelConfig.Id,
            e = TetrisUtils_1.TetrisUtils.IsHardLevel(this.CurrentLevelConfig),
            r = TetrisUtils_1.TetrisUtils.IsEggLevel(this.CurrentLevelConfig),
            s = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(i),
            o = s ? void 0 : t;
        UiManager_1.UiManager.OpenView("TetrisTipsWinView", () => {
            s ? ((e || r) && UiManager_1.UiManager.CloseView("TetrisLevelDetailView"), UiManager_1.UiManager.CloseView("TetrisPlayView")) : ActivityTetrisController_1.ActivityTetrisController.SendCompleteRequest(o, () => {
                ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.UpdateChallengeState(i, Protocol_1.Aki.Protocol.ihC.Proto_TetrisFinished)
            })
        })
    }
    IdC() {
        var t;
        return !(!this.CurrentLevelConfig || (t = this.CurrentLevelConfig.TakeBackCnt, this.ydC >= t) || !this.SdC)
    }
    TdC() {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(472);
        t.FunctionMap.set(1, () => {
            this.XGg++, 3 === this.GetGameMode() ? UiManager_1.UiManager.OpenView("TetrisTipsEndLessEndView", this.$zg.GetScore()) : UiManager_1.UiManager.OpenView("TetrisTipsLoseView")
        }), t.FunctionMap.set(2, () => {
            this.DoTakeBack()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    DoTakeBack() {
        this.SdC && (this.ydC++, this.jzg.RestoreFromSnapshot(this.SdC.BoardCells), this.HandShapes = this.LdC(this.SdC.HandShapes), this.$zg.RestoreFromSnapshot(this.SdC.ScoreSnapshot), this.Wzg.RestoreFromSnapshot(this.SdC.GemSnapshot), this.CurrentRoundIndex = this.SdC.CurrentRoundIndex, this.pQu = this.SdC.CurrentStageIndex ?? this.pQu, this.MSC = this.SdC.PlaceCount, this.IsGameOver = !1, this.NotifyUi(!1, !0))
    }
    LdC(t) {
        return t.map(t => {
            if (void 0 !== t) return {
                ConfigId: t.ConfigId,
                Offsets: t.Offsets.map(t => ({
                    Row: t.Row,
                    Column: t.Column
                })),
                ColorId: t.ColorId,
                GemType: t.GemType,
                GemFill: t.GemFill,
                GemOffSet: t.GemOffSet
            }
        })
    }
    GetRemainingTakeBackCount() {
        return this.CurrentLevelConfig ? Math.max(0, this.CurrentLevelConfig.TakeBackCnt - this.ydC) : 0
    }
    DoResetTetris() {
        this.OnCleanAnimation ? (this.mpC = !0, this.OnCleanAnimation(() => {
            this.mpC = !1, this.fpC()
        })) : this.fpC()
    }
    fpC() {
        this.SendResultLogData(3), this.ResetLevel(this.CurrentLevelConfig.Id), this.RefillHandShapes(), this.OnRefillHandShapes?.(), this.NotifyUi(!0)
    }
    pbg() {
        let i = !1,
            e = 0;
        for (let t = this.CurrentDifficulty; t < this.CurrentLevelConfig.ReduceDiffCnt.length; t++) {
            var r = this.CurrentLevelConfig.ReduceDiffCnt[t];
            this.XGg >= r && (e = t + 1, i = !0)
        }
        var t;
        return i && ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(471)).FunctionMap.set(1, () => {}), t.FunctionMap.set(2, () => {
            this.CurrentDifficulty = e, this.DoResetTetris(), UiManager_1.UiManager.OpenView("TetrisTipsTargetView", this.GetCurrentTarget())
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)), i
    }
    GenRequestMsg() {
        var t = Protocol_1.Aki.Protocol.KaC.create();
        return t.w6n = ActivityTetrisController_1.ActivityTetrisController.ActivityId, t.ZaC = {
            s5n: this.CurrentLevelConfig.Id,
            Y4n: Protocol_1.Aki.Protocol.ihC.Proto_TetrisUnlocked,
            JaC: this.GenResult(),
            yzs: void 0,
            pdC: this.CurrentDifficulty
        }, t
    }
    GenRequestMsgWithTargetResult() {
        var t = Protocol_1.Aki.Protocol.KaC.create();
        return t.w6n = ActivityTetrisController_1.ActivityTetrisController.ActivityId, t.ZaC = {
            s5n: this.CurrentLevelConfig.Id,
            Y4n: Protocol_1.Aki.Protocol.ihC.Proto_TetrisUnlocked,
            JaC: this.GetCurrentTargetRecord(),
            yzs: void 0,
            pdC: this.CurrentDifficulty
        }, t
    }
    GenInfiniteRequestMsg() {
        var t = Protocol_1.Aki.Protocol.s0C.create(),
            i = (t.ORs = ModelManager_1.ModelManager.CreatureModel.GetWorldOwner(), t.F4n = TetrisController_1.TetrisController.GetEntityId(), this.GetCurrentTarget().get(0));
        return t.SMs = void 0 !== i ? Math.min(this.$zg.GetScore(), i) : this.$zg.GetScore(), t
    }
    GenResult() {
        var t, i, e = {};
        for ([t, i] of this.GetCurrentTarget()) {
            var r = 0 === t ? this.$zg.GetScore() : this.Wzg.GetGem(t);
            e[t.toString()] = Math.min(r, i)
        }
        return e
    }
    Qzg() {
        this.Kzg = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetAllShape()
    }
    GenerateBlocks(t) {
        var e = [],
            r = this.GetBoardOccupancy(),
            s = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetBlocksFromConfig(this.CurrentLevelConfig.Id, this.CurrentRoundIndex);
        const o = [];
        for (let i = 0; i < t; i++) {
            let t = void 0;
            (t = s && s[i] ? s[i] : 0 === (h = this.tZg(r)).length ? this.iZg(this.Kzg) : 0 < (n = h.filter(t => !o.includes(t.Id))).length ? this.iZg(n) : this.iZg(h)) && o.push(t.Id);
            var h, n = TetrisUtils_1.TetrisUtils.CreateInstance(t);
            this.rZg(r, t), e.push(n)
        }
        return this.oZg(e), e
    }
    tZg(t) {
        var i = [],
            e = t.length,
            r = t[0].length;
        for (const s of this.Kzg) this.nZg(t, s, e, r) && i.push(s);
        return i
    }
    nZg(e, r, t, s) {
        for (let i = 0; i < t; i++)
            for (let t = 0; t < s; t++)
                if (this.sZg(e, r.Matrix, i, t)) return !0;
        return !1
    }
    sZg(e, r, s, o) {
        var t = r.length;
        if (0 !== t) {
            var h = r[0].length,
                i = e.length,
                n = e[0].length;
            if (i < s + t || n < o + h) return !1;
            for (let i = 0; i < t; i++)
                for (let t = 0; t < h; t++)
                    if (1 === r[i][t] && e[s + i][o + t]) return !1
        }
        return !0
    }
    rZg(s, o) {
        var t = s.length,
            i = s[0].length;
        for (let r = 0; r < t; r++)
            for (let e = 0; e < i; e++)
                if (this.sZg(s, o.Matrix, r, e)) {
                    var h = o.Matrix.length,
                        n = o.Matrix[0].length;
                    for (let i = 0; i < h; i++)
                        for (let t = 0; t < n; t++) 1 === o.Matrix[i][t] && (s[r + i][e + t] = !0);
                    return
                }
    }
    iZg(t) {
        if (!t || 0 === t.length) return this.Kzg[0];
        var i = t.reduce((t, i) => t + i.Weight, 0);
        if (i <= 0) return t[Math.floor(Math.random() * t.length)];
        let e = Math.random() * i;
        for (const r of t)
            if ((e -= r.Weight) < 0) return r;
        return t[t.length - 1]
    }
    oZg(r) {
        if (2 === this.GetGameMode()) {
            const s = this.aZg();
            if (s) {
                const o = TetrisUtils_1.TetrisUtils.GetRandomIndices(s.length, Math.floor(Math.random() * s.length) + 1);
                r.forEach((t, i) => {
                    var e;
                    o.includes(i) ? (r[i] && (e = this.lZg(s), r[i].GemType = e, r[i].ColorId = e, r[i].GemFill = this._Zg(e)), 1 === r[i].GemFill && (e = Math.floor(Math.random() * r[i].Offsets.length), r[i].GemOffSet = e)) : (t.ColorId = Math.floor(6 * Math.random()) + 1, t.GemType = 0)
                })
            }
        } else r.forEach(t => {
            t.ColorId = Math.floor(6 * Math.random()) + 1, t.GemType = 0
        })
    }
    lZg(i) {
        if (this.Wzg.CurrentGemBag = this.Wzg.CurrentGemBag.filter(t => i.includes(t)), 0 === this.Wzg.CurrentGemBag.length) {
            var e = [...i];
            for (let t = e.length - 1; 0 < t; t--) {
                var r = Math.floor(Math.random() * (t + 1));
                [e[t], e[r]] = [e[r], e[t]]
            }
            this.Wzg.CurrentGemBag = e
        }
        return this.Wzg.CurrentGemBag.pop()
    }
    _Zg(t) {
        var i = this.Wzg.GetSpawnCount(t);
        return this.Wzg.SetSpawnCount(t, ++i), i % 5 == 0 ? 2 : 1
    }
    aZg() {
        var t = this.GetCurrentTarget();
        if (t && 0 !== t.size) {
            var i, e, r = [];
            for ([i, e] of t) 0 < e - this.Wzg.GetGem(i) && r.push(i);
            return r
        }
    }
    GetCurrentGems() {
        return this.Wzg.GetCurrentGem()
    }
    GetCurrentGem(t) {
        return this.Wzg.GetCurrentGem().get(t) ?? 0
    }
    GetCurrentScore() {
        return this.$zg.GetScore()
    }
    SetComboCount(t) {
        this.$zg.SetComboCount(t, this.CurrentRoundIndex)
    }
    GetScoreModel() {
        return this.$zg
    }
    Calculate(t, i, e) {
        return this.$zg.Calculate(t, i, e)
    }
    CVc(t) {
        var e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetTetrisMap(t);
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) this.jzg.Cells[i][t] = this.uZg(e[i][t])
    }
    uZg(t) {
        var i = new TetrisPlayData_1.TetrisCellData;
        return t.Block ? (i.Type = 2, i.ColorId = 7) : 0 === t.Color ? i.Type = 0 : (i.Type = 1, i.GemType = t.Gem, i.ColorId = t.Color, i.SealState = t.Seal), i
    }
    CanPlaceShape(t, i, e) {
        for (const o of t) {
            var r = i + o.Row,
                s = e + o.Column;
            if (r < 0 || r >= TerisDefine_1.BOARDROWS || s < 0 || s >= TerisDefine_1.BOARDCOLS) return !1;
            if (this.jzg.Cells[r][s].IsOccupied) return !1
        }
        return !0
    }
    PlaceShape(e, r, s) {
        return !!this.CanPlaceShape(e.Offsets, r, s) && (e.Offsets.forEach((t, i) => {
            t = this.jzg.Cells[r + t.Row][s + t.Column];
            t.Type = 1, t.ColorId = e.ColorId, (2 === e.GemFill || 1 === e.GemFill && i === e.GemOffSet) && (t.GemType = e.GemType)
        }), !0)
    }
    CheckAndClear() {
        var t = [],
            r = [];
        const e = [],
            s = [],
            o = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++) {
            let i = !0;
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                if (!this.jzg.Cells[e][t].IsOccupied) {
                    i = !1;
                    break
                } i && t.push(e)
        }
        for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++) {
            let i = !0;
            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++)
                if (!this.jzg.Cells[t][e].IsOccupied) {
                    i = !1;
                    break
                } i && r.push(e)
        }
        const h = new Set;
        return t.forEach(i => {
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) h.add(TetrisUtils_1.TetrisUtils.GenPosKey(i, t))
        }), r.forEach(i => {
            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++) h.add(TetrisUtils_1.TetrisUtils.GenPosKey(t, i))
        }), h.forEach(t => {
            var t = TetrisUtils_1.TetrisUtils.ParsePosKey(t),
                i = this.jzg.Cells[t.Row][t.Column];
            2 !== i.Type && (2 === i.SealState ? (o.push({
                Row: t.Row,
                Column: t.Column,
                ColorId: i.ColorId
            }), i.SealState = 1) : 1 === i.SealState ? (o.push({
                Row: t.Row,
                Column: t.Column,
                ColorId: i.ColorId
            }), i.SealState = 0) : (0 !== i.GemType && e.push(i.GemType), s.push({
                Row: t.Row,
                Column: t.Column,
                ColorId: i.ColorId
            }), i.Reset()))
        }), {
            Lines: t.length + r.length,
            CollectedGems: e,
            ClearedPositions: s,
            SealChangePositions: o,
            ClearedRows: t,
            ClearedCols: r
        }
    }
    IsBoardEmpty() {
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                if (1 === this.jzg.Cells[i][t].Type) return !1;
        return !0
    }
    GetBoardOccupancy() {
        return this.jzg.GetBoardOccupancy()
    }
    GetClearAbleRowsAndColsIfPlace(t) {
        var i = this.jzg.GetBoardOccupancy(),
            r = [];
        for (let t = 0; t < TerisDefine_1.BOARDROWS; t++) r[t] = [...i[t]];
        for (const e of t) 0 <= e.Row && e.Row < TerisDefine_1.BOARDROWS && 0 <= e.Column && e.Column < TerisDefine_1.BOARDCOLS && (r[e.Row][e.Column] = !0);
        var s = [],
            o = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++) {
            let i = !0;
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                if (!r[e][t]) {
                    i = !1;
                    break
                } i && s.push(e)
        }
        for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++) {
            let i = !0;
            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++)
                if (!r[t][e]) {
                    i = !1;
                    break
                } i && o.push(e)
        }
        return {
            Rows: s,
            Cols: o
        }
    }
    RSC() {
        var t = [],
            r = this.jzg.Cells;
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++) {
            let i = "";
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) i += r[e][t].IsOccupied ? "1" : "0";
            t.push(i)
        }
        return t
    }
    LSC() {
        return this.SSC <= 0 ? 0 : Math.round((Date.now() - this.SSC) / 1e3)
    }
    aRC() {
        var t = ModelManager_1.ModelManager.PlayerInfoModel?.GetId() ?? 0;
        this.sRC = t + "_" + Date.now()
    }
    hRC() {
        return this.sRC.length <= 0 && this.aRC(), this.sRC
    }
    TSC(t) {
        return t.filter(t => void 0 !== t).map(t => t.ConfigId).join(",")
    }
    bSC() {
        if (2 !== this.GetGameMode()) return "-1";
        var t = this.Wzg.GetCurrentGem();
        const e = [];
        return t.forEach((t, i) => {
            0 < t && e.push(i + ":" + t)
        }), e.join(",")
    }
    SendStartLogData() {
        var t, i = new LogReportDefine_1.TetrisStartLogEvent,
            e = this.CurrentLevelConfig;
        e && (t = e.Id, i.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId, i.i_inst_id = t, i.i_type = e.Mode, i.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(t) ? 1 : 0, i.s_trace_id = this.hRC()), LogReportController_1.LogReportController.LogReport(i)
    }
    SendResultLogData(t) {
        var i, e, r = new LogReportDefine_1.TetrisResultLogEvent,
            s = this.CurrentLevelConfig;
        s && (i = s.Id, e = this.RSC(), r.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId, r.i_inst_id = i, r.i_type = s.Mode, r.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(i) ? 1 : 0, r.s_trace_id = this.hRC(), r.i_if_back = 0 < this.ydC ? 1 : 0, r.i_inst_diff = this.CurrentDifficulty, r.i_result = t, r.i_display_mode = 2 === this.GetGameMode() ? 2 : 1, r.i_get_score = this.$zg.GetScore(), r.i_combo_max = this.$zg.GetMaxComboCount(), r.o_reward_items_new = this.bSC(), r.i_round = this.pQu, r.i_count = this.MSC, r.i_cost_time = this.LSC(), r.i_first_tab = this.ESC, r.i_second_tab = this.ISC, r.o_line_end1 = e[0] ?? "", r.o_line_end2 = e[1] ?? "", r.o_line_end3 = e[2] ?? "", r.o_line_end4 = e[3] ?? "", r.o_line_end5 = e[4] ?? "", r.o_line_end6 = e[5] ?? ""), LogReportController_1.LogReportController.LogReport(r)
    }
    wSC(t, i) {
        t.o_line_start1 = i[0] ?? "", t.o_line_start2 = i[1] ?? "", t.o_line_start3 = i[2] ?? "", t.o_line_start4 = i[3] ?? "", t.o_line_start5 = i[4] ?? "", t.o_line_start6 = i[5] ?? "", t.o_line_start7 = i[6] ?? "", t.o_line_start8 = i[7] ?? "", t.o_line_end1 = i[0] ?? "", t.o_line_end2 = i[1] ?? "", t.o_line_end3 = i[2] ?? "", t.o_line_end4 = i[3] ?? "", t.o_line_end5 = i[4] ?? "", t.o_line_end6 = i[5] ?? "", t.o_line_end7 = i[6] ?? "", t.o_line_end8 = i[7] ?? ""
    }
    SendRoundLogData() {
        var t, i = new LogReportDefine_1.TetrisRoundLogEvent,
            e = this.CurrentLevelConfig;
        e && (e = e.Id, t = this.RSC(), i.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId, i.i_inst_id = e, i.i_type = this.GetGameMode(), i.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(e) ? 1 : 0, i.s_trace_id = this.hRC(), i.i_if_back = 0 < this.ydC ? 1 : 0, i.i_inst_diff = this.CurrentDifficulty, i.i_round = this.pQu, i.i_result = 0, i.i_display_mode = 2 === this.GetGameMode() ? 2 : 1, i.i_get_score = this.$zg.GetScore(), i.if_con_combo = 0 < this.$zg.GetComboCount() ? 1 : 0, i.i_combo_max = this.$zg.GetComboCount(), i.o_reward_items_new = this.bSC(), i.i_first_tab = this.ISC, i.i_count = this.MSC, i.i_cost_time = this.LSC(), this.wSC(i, t)), LogReportController_1.LogReportController.LogReport(i)
    }
}
exports.TetrisPlayController = TetrisPlayController;
//# sourceMappingURL=TetrisPlayController.js.map