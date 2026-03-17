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
        this.jzg = new TetrisPlayData_1.TetrisBoardData, this.$zg = new TetrisPlayData_1.TetrisScoreData, this.Wzg = new TetrisPlayData_1.TetrisGemData, this.Kzg = [], this.HandShapes = [], this.CurrentLevelConfig = void 0, this.IsGameOver = !1, this.CurrentRoundIndex = 0, this.XGg = 0, this.CurrentDifficulty = 0, this.ydC = 0, this.SdC = void 0, this.SSC = 0, this.MSC = 0, this.ESC = "", this.ISC = "", this.mpC = !1, this.OnDataUpdate = void 0, this.OnCombo = void 0, this.OnRefillHandShapes = void 0, this.OnPlaceAnimation = void 0, this.OnRemoveAnimation = void 0, this.OnCleanAnimation = void 0, this.OnLoseBoardAnimation = void 0
    }
    InitLevel(t) {
        this.SSC = Date.now(), this.MSC = 0, this.ESC = "", this.ISC = "", this.CurrentRoundIndex = 1, this.gAf(t), this.CVc(t), this.Qzg()
    }
    ResetLevel(t) {
        this.SSC = Date.now(), this.MSC = 0, this.ESC = "", this.ISC = "", this.CurrentRoundIndex = 1, this.jzg.Reset(), this.$zg.Reset(), this.Wzg.Reset(), this.HandShapes = [], this.IsGameOver = !1, this.ydC = 0, this.SdC = void 0, this.CVc(t)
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
        var t, e, i = {};
        for ([t, e] of this.GetCurrentTarget()) i[t.toString()] = e;
        return i
    }
    OnPlayerDropShape(t, e, i) {
        var r, s;
        this.IsGameOver || this.mpC || (r = this.HandShapes[t]) && this.CanPlaceShape(r.Offsets, e, i) && (this.PlaceShape(r, e, i), this.MSC++, s = r.Offsets.length, this.HandShapes[t] = void 0, this.Xzg(s), this.dEC(), this.NotifyUi(), t = r.Offsets.map(t => ({
            Row: e + t.Row,
            Column: i + t.Column
        })), this.OnPlaceAnimation?.(t, () => {
            this.UpdateGameState(), this.SendRoundLogData(), this.CurrentRoundIndex++
        }))
    }
    Xzg(t) {
        var e = this.CheckAndClear();
        const i = this.IsBoardEmpty();
        var r = this.Calculate(e.Lines, i, this.CurrentRoundIndex);
        const s = new Map;
        if (0 < e.CollectedGems.length && e.CollectedGems.forEach(t => {
                this.Wzg.AddGem(t, 1);
                var e = s.get(t) ?? 0;
                s.set(t, e + 1)
            }), 0 < e.Lines && this.OnCombo) {
            var o, h, n = this.$zg.GetComboCount(),
                a = e.ClearedRows.length + e.ClearedCols.length,
                l = [];
            for ([o, h] of s) l.push({
                GemId: o,
                GetGemCount: h
            });
            a = {
                ClearedLines: a,
                IsBoardEmpty: i,
                ComboCount: n,
                Score: r,
                GemList: l,
                ClearedRows: e.ClearedRows,
                ClearedCols: e.ClearedCols,
                GameMode: this.GetGameMode()
            };
            this.OnCombo(a)
        }(0 < e.ClearedPositions.length || 0 < e.SealChangePositions.length) && this.OnRemoveAnimation && (this.mpC = !0, this.OnRemoveAnimation(e.ClearedPositions, e.SealChangePositions, e.ClearedRows, e.ClearedCols, () => {
            i && this.OnCleanAnimation && this.OnCleanAnimation(), this.mpC = !1
        }))
    }
    UpdateGameState() {
        this.Jzg() ? (this.IsGameOver = !0, this.OnGameWin(), this.SendResultLogData()) : this.Zzg() && (this.IsGameOver = !0, this.eZg())
    }
    dEC() {
        this.HandShapes.every(t => void 0 === t) && (this.RefillHandShapes(), this.OnRefillHandShapes?.())
    }
    RefillHandShapes() {
        this.HandShapes = this.GenerateBlocks(this.CurrentLevelConfig.BlockNum);
        var t = this.TSC(this.HandShapes);
        "" === this.ESC && (this.ESC = t), this.ISC = t, this.MdC()
    }
    MdC() {
        this.SdC = {
            BoardCells: this.jzg.CloneCells(),
            HandShapes: this.EdC(),
            ScoreSnapshot: this.$zg.CreateSnapshot(),
            GemSnapshot: this.Wzg.CreateSnapshot(),
            CurrentRoundIndex: this.CurrentRoundIndex,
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
            var t, e, i = this.GetGameMode();
            if (1 === i) return this.GetCurrentScore() >= this.GetCurrentTarget().get(0);
            if (2 === i) {
                for ([t, e] of this.GetCurrentTarget())
                    if (this.Wzg.GetGem(t) < e) return !1;
                return !0
            }
        }
        return !1
    }
    Zzg() {
        for (const i of this.HandShapes)
            if (void 0 !== i)
                for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
                    for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                        if (this.CanPlaceShape(i.Offsets, e, t)) return !1;
        return !0
    }
    NotifyUi(t = !1, e = !1) {
        this.OnDataUpdate && this.OnDataUpdate(t, e)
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
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) {
                var i = this.jzg.Cells[e][t];
                i.Reset(), i.ColorId = 7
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
        const e = this.CurrentLevelConfig.Id,
            i = TetrisUtils_1.TetrisUtils.IsHardLevel(this.CurrentLevelConfig),
            r = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(e),
            s = r ? void 0 : t;
        UiManager_1.UiManager.OpenView("TetrisTipsWinView", () => {
            r ? (UiManager_1.UiManager.CloseView("TetrisPlayView"), i && UiManager_1.UiManager.CloseView("TetrisLevelDetailView")) : ActivityTetrisController_1.ActivityTetrisController.SendCompleteRequest(s, () => {
                ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.UpdateChallengeState(e, Protocol_1.Aki.Protocol.ihC.Proto_TetrisFinished)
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
        this.SdC && (this.ydC++, this.jzg.RestoreFromSnapshot(this.SdC.BoardCells), this.HandShapes = this.LdC(this.SdC.HandShapes), this.$zg.RestoreFromSnapshot(this.SdC.ScoreSnapshot), this.Wzg.RestoreFromSnapshot(this.SdC.GemSnapshot), this.CurrentRoundIndex = this.SdC.CurrentRoundIndex, this.MSC = this.SdC.PlaceCount, this.IsGameOver = !1, this.NotifyUi(!1, !0))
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
        this.ResetLevel(this.CurrentLevelConfig.Id), this.RefillHandShapes(), this.OnRefillHandShapes?.(), this.NotifyUi(!0)
    }
    pbg() {
        let e = !1,
            i = 0;
        for (let t = this.CurrentDifficulty; t < this.CurrentLevelConfig.ReduceDiffCnt.length; t++) {
            var r = this.CurrentLevelConfig.ReduceDiffCnt[t];
            this.XGg >= r && (i = t + 1, e = !0)
        }
        var t;
        return e && ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(471)).FunctionMap.set(1, () => {}), t.FunctionMap.set(2, () => {
            this.CurrentDifficulty = i, this.DoResetTetris(), UiManager_1.UiManager.OpenView("TetrisTipsTargetView", this.GetCurrentTarget())
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)), e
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
        var t = Protocol_1.Aki.Protocol.s0C.create();
        return t.ORs = ModelManager_1.ModelManager.CreatureModel.GetWorldOwner(), t.F4n = TetrisController_1.TetrisController.GetEntityId(), t.SMs = this.$zg.GetScore(), t
    }
    GenResult() {
        var t = {};
        for (const e of this.GetCurrentTarget().keys()) 0 === e ? t[e.toString()] = this.$zg.GetScore() : t[e.toString()] = this.Wzg.GetGem(e);
        return t
    }
    Qzg() {
        this.Kzg = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetAllShape()
    }
    GenerateBlocks(t) {
        var i = [],
            r = this.GetBoardOccupancy(),
            s = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetBlocksFromConfig(this.CurrentLevelConfig.Id, this.CurrentRoundIndex);
        const o = [];
        for (let e = 0; e < t; e++) {
            let t = void 0;
            (t = s && s[e] ? s[e] : 0 === (h = this.tZg(r)).length ? this.iZg(this.Kzg) : 0 < (n = h.filter(t => !o.includes(t.Id))).length ? this.iZg(n) : this.iZg(h)) && o.push(t.Id);
            var h, n = TetrisUtils_1.TetrisUtils.CreateInstance(t);
            this.rZg(r, t), i.push(n)
        }
        return this.oZg(i), i
    }
    tZg(t) {
        var e = [],
            i = t.length,
            r = t[0].length;
        for (const s of this.Kzg) this.nZg(t, s, i, r) && e.push(s);
        return e
    }
    nZg(i, r, t, s) {
        for (let e = 0; e < t; e++)
            for (let t = 0; t < s; t++)
                if (this.sZg(i, r.Matrix, e, t)) return !0;
        return !1
    }
    sZg(i, r, s, o) {
        var t = r.length;
        if (0 !== t) {
            var h = r[0].length,
                e = i.length,
                n = i[0].length;
            if (e < s + t || n < o + h) return !1;
            for (let e = 0; e < t; e++)
                for (let t = 0; t < h; t++)
                    if (1 === r[e][t] && i[s + e][o + t]) return !1
        }
        return !0
    }
    rZg(s, o) {
        var t = s.length,
            e = s[0].length;
        for (let r = 0; r < t; r++)
            for (let i = 0; i < e; i++)
                if (this.sZg(s, o.Matrix, r, i)) {
                    var h = o.Matrix.length,
                        n = o.Matrix[0].length;
                    for (let e = 0; e < h; e++)
                        for (let t = 0; t < n; t++) 1 === o.Matrix[e][t] && (s[r + e][i + t] = !0);
                    return
                }
    }
    iZg(t) {
        if (!t || 0 === t.length) return this.Kzg[0];
        var e = t.reduce((t, e) => t + e.Weight, 0);
        if (e <= 0) return t[Math.floor(Math.random() * t.length)];
        let i = Math.random() * e;
        for (const r of t)
            if ((i -= r.Weight) < 0) return r;
        return t[t.length - 1]
    }
    oZg(r) {
        if (2 === this.GetGameMode()) {
            const s = this.aZg();
            if (s) {
                const o = TetrisUtils_1.TetrisUtils.GetRandomIndices(s.length, Math.floor(Math.random() * s.length) + 1);
                r.forEach((t, e) => {
                    var i;
                    o.includes(e) ? (r[e] && (i = this.lZg(s), r[e].GemType = i, r[e].ColorId = i, r[e].GemFill = this._Zg(i)), 1 === r[e].GemFill && (i = Math.floor(Math.random() * r[e].Offsets.length), r[e].GemOffSet = i)) : (t.ColorId = Math.floor(6 * Math.random()) + 1, t.GemType = 0)
                })
            }
        } else r.forEach(t => {
            t.ColorId = Math.floor(6 * Math.random()) + 1, t.GemType = 0
        })
    }
    lZg(e) {
        if (this.Wzg.CurrentGemBag = this.Wzg.CurrentGemBag.filter(t => e.includes(t)), 0 === this.Wzg.CurrentGemBag.length) {
            var i = [...e];
            for (let t = i.length - 1; 0 < t; t--) {
                var r = Math.floor(Math.random() * (t + 1));
                [i[t], i[r]] = [i[r], i[t]]
            }
            this.Wzg.CurrentGemBag = i
        }
        return this.Wzg.CurrentGemBag.pop()
    }
    _Zg(t) {
        var e = this.Wzg.GetSpawnCount(t);
        return this.Wzg.SetSpawnCount(t, ++e), e % 5 == 0 ? 2 : 1
    }
    aZg() {
        var t = this.GetCurrentTarget();
        if (t && 0 !== t.size) {
            var e, i, r = [];
            for ([e, i] of t) 0 < i - this.Wzg.GetGem(e) && r.push(e);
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
    GetScoreModel() {
        return this.$zg
    }
    Calculate(t, e, i) {
        return this.$zg.Calculate(t, e, i)
    }
    CVc(t) {
        var i = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetTetrisMap(t);
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) this.jzg.Cells[e][t] = this.uZg(i[e][t])
    }
    uZg(t) {
        var e = new TetrisPlayData_1.TetrisCellData;
        return t.Block ? (e.Type = 2, e.ColorId = 7) : 0 === t.Color ? e.Type = 0 : (e.Type = 1, e.GemType = t.Gem, e.ColorId = t.Color, e.SealState = t.Seal), e
    }
    CanPlaceShape(t, e, i) {
        for (const o of t) {
            var r = e + o.Row,
                s = i + o.Column;
            if (r < 0 || r >= TerisDefine_1.BOARDROWS || s < 0 || s >= TerisDefine_1.BOARDCOLS) return !1;
            if (this.jzg.Cells[r][s].IsOccupied) return !1
        }
        return !0
    }
    PlaceShape(i, r, s) {
        return !!this.CanPlaceShape(i.Offsets, r, s) && (i.Offsets.forEach((t, e) => {
            t = this.jzg.Cells[r + t.Row][s + t.Column];
            t.Type = 1, t.ColorId = i.ColorId, (2 === i.GemFill || 1 === i.GemFill && e === i.GemOffSet) && (t.GemType = i.GemType)
        }), !0)
    }
    CheckAndClear() {
        var t = [],
            r = [];
        const i = [],
            s = [],
            o = [];
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++) {
            let e = !0;
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                if (!this.jzg.Cells[i][t].IsOccupied) {
                    e = !1;
                    break
                } e && t.push(i)
        }
        for (let i = 0; i < TerisDefine_1.BOARDCOLS; i++) {
            let e = !0;
            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++)
                if (!this.jzg.Cells[t][i].IsOccupied) {
                    e = !1;
                    break
                } e && r.push(i)
        }
        const h = new Set;
        return t.forEach(e => {
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) h.add(TetrisUtils_1.TetrisUtils.GenPosKey(e, t))
        }), r.forEach(e => {
            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++) h.add(TetrisUtils_1.TetrisUtils.GenPosKey(t, e))
        }), h.forEach(t => {
            var t = TetrisUtils_1.TetrisUtils.ParsePosKey(t),
                e = this.jzg.Cells[t.Row][t.Column];
            2 !== e.Type && (2 === e.SealState ? (o.push({
                Row: t.Row,
                Column: t.Column,
                ColorId: e.ColorId
            }), e.SealState = 1) : 1 === e.SealState ? (o.push({
                Row: t.Row,
                Column: t.Column,
                ColorId: e.ColorId
            }), e.SealState = 0) : (0 !== e.GemType && i.push(e.GemType), s.push({
                Row: t.Row,
                Column: t.Column,
                ColorId: e.ColorId
            }), e.Reset()))
        }), {
            Lines: t.length + r.length,
            CollectedGems: i,
            ClearedPositions: s,
            SealChangePositions: o,
            ClearedRows: t,
            ClearedCols: r
        }
    }
    IsBoardEmpty() {
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                if (1 === this.jzg.Cells[e][t].Type) return !1;
        return !0
    }
    GetBoardOccupancy() {
        return this.jzg.GetBoardOccupancy()
    }
    GetClearAbleRowsAndColsIfPlace(t) {
        var e = this.jzg.GetBoardOccupancy(),
            r = [];
        for (let t = 0; t < TerisDefine_1.BOARDROWS; t++) r[t] = [...e[t]];
        for (const i of t) 0 <= i.Row && i.Row < TerisDefine_1.BOARDROWS && 0 <= i.Column && i.Column < TerisDefine_1.BOARDCOLS && (r[i.Row][i.Column] = !0);
        var s = [],
            o = [];
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++) {
            let e = !0;
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                if (!r[i][t]) {
                    e = !1;
                    break
                } e && s.push(i)
        }
        for (let i = 0; i < TerisDefine_1.BOARDCOLS; i++) {
            let e = !0;
            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++)
                if (!r[t][i]) {
                    e = !1;
                    break
                } e && o.push(i)
        }
        return {
            Rows: s,
            Cols: o
        }
    }
    RSC() {
        var t = [],
            r = this.jzg.Cells;
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++) {
            let e = "";
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) e += r[i][t].IsOccupied ? "1" : "0";
            t.push(e)
        }
        return t
    }
    LSC() {
        return this.SSC <= 0 ? 0 : Math.round((Date.now() - this.SSC) / 1e3)
    }
    TSC(t) {
        return t.filter(t => void 0 !== t).map(t => t.ConfigId).join(",")
    }
    bSC() {
        var t = this.Wzg.GetCurrentGem();
        const i = [];
        return t.forEach((t, e) => {
            0 < t && i.push(e + ":" + t)
        }), i.join(",")
    }
    SendResultLogData() {
        var t, e, i = new LogReportDefine_1.TetrisResultLogEvent,
            r = this.CurrentLevelConfig;
        r && (t = r.Id, e = this.RSC(), i.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId, i.i_inst_id = t, i.i_type = r.Mode, i.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(t) ? 0 : 1, i.s_trace_id = "", i.i_if_back = 0 < this.ydC ? 1 : 0, i.i_inst_diff = this.CurrentDifficulty, i.i_result = this.IsGameOver ? 0 : 1, i.i_display_mode = 2 === this.GetGameMode() ? 2 : 1, i.i_get_score = this.$zg.GetScore(), i.i_combo_max = this.$zg.GetMaxComboCount(), i.o_reward_items_new = this.bSC(), i.i_round = this.CurrentRoundIndex, i.i_count = this.MSC, i.i_cost_time = this.LSC(), i.i_first_tab = this.ESC, i.i_second_tab = this.ISC, i.o_line_end1 = e[0] ?? "", i.o_line_end2 = e[1] ?? "", i.o_line_end3 = e[2] ?? "", i.o_line_end4 = e[3] ?? "", i.o_line_end5 = e[4] ?? "", i.o_line_end6 = e[5] ?? ""), LogReportController_1.LogReportController.LogReport(i)
    }
    wSC(t, e) {
        t.o_line_start1 = e[0] ?? "", t.o_line_start2 = e[1] ?? "", t.o_line_start3 = e[2] ?? "", t.o_line_start4 = e[3] ?? "", t.o_line_start5 = e[4] ?? "", t.o_line_start6 = e[5] ?? "", t.o_line_start7 = e[6] ?? "", t.o_line_start8 = e[7] ?? "", t.o_line_end1 = e[0] ?? "", t.o_line_end2 = e[1] ?? "", t.o_line_end3 = e[2] ?? "", t.o_line_end4 = e[3] ?? "", t.o_line_end5 = e[4] ?? "", t.o_line_end6 = e[5] ?? "", t.o_line_end7 = e[6] ?? "", t.o_line_end8 = e[7] ?? ""
    }
    SendRoundLogData() {
        var t, e = new LogReportDefine_1.TetrisRoundLogEvent,
            i = this.CurrentLevelConfig;
        i && (i = i.Id, t = this.RSC(), e.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId, e.i_inst_id = i, e.i_type = this.GetGameMode(), e.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(i) ? 0 : 1, e.s_trace_id = "", e.i_if_back = 0 < this.ydC ? 1 : 0, e.i_inst_diff = this.CurrentDifficulty, e.i_round = this.CurrentRoundIndex, e.i_result = 0, e.i_display_mode = 2 === this.GetGameMode() ? 2 : 1, e.i_get_score = this.$zg.GetScore(), e.if_con_combo = 0 < this.$zg.GetComboCount() ? 1 : 0, e.i_combo_max = this.$zg.GetComboCount(), e.o_reward_items_new = this.bSC(), e.i_first_tab = this.ISC, e.i_count = this.MSC, e.i_cost_time = this.LSC(), this.wSC(e, t)), LogReportController_1.LogReportController.LogReport(e)
    }
}
exports.TetrisPlayController = TetrisPlayController;
//# sourceMappingURL=TetrisPlayController.js.map