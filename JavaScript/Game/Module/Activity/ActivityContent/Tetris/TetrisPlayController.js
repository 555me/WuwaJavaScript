"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TetrisPlayController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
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
        this.meC = new TetrisPlayData_1.TetrisBoardData, this.feC = new TetrisPlayData_1.TetrisScoreData, this.geC = new TetrisPlayData_1.TetrisGemData, this.CeC = [], this.HandShapes = [], this.CurrentLevelConfig = void 0, this.IsGameOver = !1, this.CurrentRoundIndex = 0, this.hFg = 0, this.CurrentDifficulty = 0, this.ApC = 0, this.DpC = void 0, this.hkC = 0, this.Qhp = "", this.lkC = 0, this._kC = "", this.ukC = "", this.pQu = 0, this.KbC = !1, this.xrp = !1, this.OnDataUpdate = void 0, this.OnCombo = void 0, this.OnRefillHandShapes = void 0, this.OnPlaceAnimation = void 0, this.OnRemoveAnimation = void 0, this.OnCleanAnimation = void 0, this.OnLoseBoardAnimation = void 0
    }
    InitLevel(t) {
        this.hkC = Date.now(), this.Xhp(), this.lkC = 0, this._kC = "", this.ukC = "", this.pQu = 1, this.CurrentRoundIndex = 1, this.gAf(t), this.CVc(t), this.peC(), this.SendStartLogData()
    }
    SetUseDialogWinOnly(t) {
        this.xrp = t
    }
    ResetLevel(t) {
        this.hkC = Date.now(), this.Xhp(), this.lkC = 0, this._kC = "", this.ukC = "", this.pQu = 1, this.CurrentRoundIndex = 1, this.meC.Reset(), this.feC.Reset(), this.geC.Reset(), this.HandShapes = [], this.IsGameOver = !1, this.ApC = 0, this.DpC = void 0, this.CVc(t), this.SendStartLogData()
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
        this.IsGameOver || this.KbC || (r = this.HandShapes[t]) && this.CanPlaceShape(r.Offsets, e, i) && (this.PlaceShape(r, e, i), this.lkC++, s = r.Offsets.length, this.HandShapes[t] = void 0, this.veC(s), this.f3C(), this.NotifyUi(), t = r.Offsets.map(t => ({
            Row: e + t.Row,
            Column: i + t.Column
        })), this.OnPlaceAnimation?.(t, () => {
            this.UpdateGameState(), this.CurrentRoundIndex++
        }))
    }
    veC(t) {
        var e = this.CheckAndClear(),
            i = this.IsBoardEmpty(),
            r = this.Calculate(e.Lines, i, this.CurrentRoundIndex);
        0 !== r && this.Brp();
        const s = new Map;
        if (0 < e.CollectedGems.length && e.CollectedGems.forEach(t => {
                this.geC.AddGem(t, 1);
                var e = s.get(t) ?? 0;
                s.set(t, e + 1)
            }), 0 < e.Lines && this.OnCombo) {
            var o, h, n = this.feC.GetComboCount(),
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
        }
        if ((0 < e.ClearedPositions.length || 0 < e.SealChangePositions.length) && this.OnRemoveAnimation) {
            this.KbC = !0;
            const _ = i && void 0 !== this.OnCleanAnimation;
            this.OnRemoveAnimation(e.ClearedPositions, e.SealChangePositions, e.ClearedRows, e.ClearedCols, _, () => {
                _ ? this.OnCleanAnimation?.(() => {
                    this.KbC = !1
                }) : this.KbC = !1
            })
        }
    }
    UpdateGameState() {
        this.SeC() ? (this.IsGameOver = !0, this.OnGameWin(), this.SendResultLogData(1)) : this.EeC() && (this.IsGameOver = !0, this.IeC())
    }
    f3C() {
        this.HandShapes.every(t => void 0 === t) && (this.pQu++, this.RefillHandShapes(), this.OnRefillHandShapes?.())
    }
    RefillHandShapes() {
        this.HandShapes = this.GenerateBlocks(this.CurrentLevelConfig.BlockNum);
        var t = this.ckC(this.HandShapes);
        "" === this._kC && (this._kC = t), this.ukC = t, this.UpC(), this.SendRoundLogData()
    }
    UpC() {
        this.DpC = {
            BoardCells: this.meC.CloneCells(),
            HandShapes: this.xpC(),
            ScoreSnapshot: this.feC.CreateSnapshot(),
            GemSnapshot: this.geC.CreateSnapshot(),
            CurrentRoundIndex: this.CurrentRoundIndex,
            CurrentStageIndex: this.pQu,
            PlaceCount: this.lkC
        }
    }
    xpC() {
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
    SeC() {
        if (this.CurrentLevelConfig && !this.xrp) {
            var t, e, i = this.GetGameMode();
            if (1 === i) return this.GetCurrentScore() >= this.GetCurrentTarget().get(0);
            if (2 === i) {
                for ([t, e] of this.GetCurrentTarget())
                    if (this.geC.GetGem(t) < e) return !1;
                return !0
            }
        }
        return !1
    }
    EeC() {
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
        return this.meC
    }
    GetHandShapes() {
        return this.HandShapes
    }
    IeC() {
        this.BpC() ? this.kpC() : (this.C3C(), this.OnLoseBoardAnimation?.(() => {
            this.hFg++, 3 === this.GetGameMode() ? UiManager_1.UiManager.OpenView("TetrisTipsEndLessEndView", this.feC.GetScore()) : UiManager_1.UiManager.OpenView("TetrisTipsLoseView")
        }))
    }
    C3C() {
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) {
                var i = this.meC.Cells[e][t];
                i.Reset(), i.ColorId = 7
            }
    }
    OnLoseReset() {
        this.pbg(), this.DoResetTetris()
    }
    OnGameWin() {
        this.DoOnGameWin(this.GenRequestMsg())
    }
    OnGameWinQuickComplete() {
        this.DoOnGameWin(this.GenRequestMsgWithTargetResult())
    }
    DoOnGameWin(t) {
        const e = this.CurrentLevelConfig.Id,
            i = TetrisUtils_1.TetrisUtils.IsHardLevel(this.CurrentLevelConfig),
            r = TetrisUtils_1.TetrisUtils.IsEggLevel(this.CurrentLevelConfig),
            s = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(e),
            o = s ? void 0 : t;
        UiManager_1.UiManager.OpenView("TetrisTipsWinView", () => {
            s || void 0 === o ? ((i || r) && UiManager_1.UiManager.CloseView("TetrisLevelDetailView"), UiManager_1.UiManager.CloseView("TetrisPlayView")) : ActivityTetrisController_1.ActivityTetrisController.SendCompleteRequest(o, () => {
                ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.UpdateChallengeState(e, Protocol_1.Aki.Protocol.HlC.Proto_TetrisFinished)
            })
        })
    }
    BpC() {
        var t;
        return !(!this.CurrentLevelConfig || (t = this.CurrentLevelConfig.TakeBackCnt, this.ApC >= t) || !this.DpC)
    }
    kpC() {
        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(472);
        t.FunctionMap.set(1, () => {
            this.hFg++, 3 === this.GetGameMode() ? UiManager_1.UiManager.OpenView("TetrisTipsEndLessEndView", this.feC.GetScore()) : UiManager_1.UiManager.OpenView("TetrisTipsLoseView")
        }), t.FunctionMap.set(2, () => {
            this.DoTakeBack()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    DoTakeBack() {
        var t;
        this.DpC && (this.ApC++, t = this.GetCurrentScore(), this.meC.RestoreFromSnapshot(this.DpC.BoardCells), this.HandShapes = this.OpC(this.DpC.HandShapes), this.feC.RestoreFromSnapshot(this.DpC.ScoreSnapshot), this.geC.RestoreFromSnapshot(this.DpC.GemSnapshot), this.CurrentRoundIndex = this.DpC.CurrentRoundIndex, this.pQu = this.DpC.CurrentStageIndex ?? this.pQu, this.lkC = this.DpC.PlaceCount, this.IsGameOver = !1, t !== this.GetCurrentScore() && this.Brp(), this.NotifyUi(!1, !0))
    }
    OpC(t) {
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
        return this.CurrentLevelConfig ? Math.max(0, this.CurrentLevelConfig.TakeBackCnt - this.ApC) : 0
    }
    DoResetTetris() {
        this.OnCleanAnimation ? (this.KbC = !0, this.OnCleanAnimation(() => {
            this.KbC = !1, this.XbC()
        })) : this.XbC()
    }
    XbC() {
        this.SendResultLogData(3), this.ResetLevel(this.CurrentLevelConfig.Id), this.RefillHandShapes(), this.OnRefillHandShapes?.(), this.NotifyUi(!0)
    }
    pbg() {
        let e = !1,
            i = 0;
        for (let t = this.CurrentDifficulty; t < this.CurrentLevelConfig.ReduceDiffCnt.length; t++) {
            var r = this.CurrentLevelConfig.ReduceDiffCnt[t];
            this.hFg >= r && (i = t + 1, e = !0)
        }
        var t;
        return e && ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(471)).FunctionMap.set(1, () => {}), t.FunctionMap.set(2, () => {
            this.CurrentDifficulty = i, this.DoResetTetris(), UiManager_1.UiManager.OpenView("TetrisTipsTargetView", this.GetCurrentTarget())
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)), e
    }
    GenRequestMsg() {
        var t = Protocol_1.Aki.Protocol.xlC.create();
        return t.w6n = ActivityTetrisController_1.ActivityTetrisController.ActivityId, t.FlC = {
            s5n: this.CurrentLevelConfig.Id,
            Y4n: Protocol_1.Aki.Protocol.HlC.Proto_TetrisUnlocked,
            OlC: this.GenResult(),
            yzs: void 0,
            wpC: this.CurrentDifficulty
        }, t
    }
    GenRequestMsgWithTargetResult() {
        var t = Protocol_1.Aki.Protocol.xlC.create();
        return t.w6n = ActivityTetrisController_1.ActivityTetrisController.ActivityId, t.FlC = {
            s5n: this.CurrentLevelConfig.Id,
            Y4n: Protocol_1.Aki.Protocol.HlC.Proto_TetrisUnlocked,
            OlC: this.GetCurrentTargetRecord(),
            yzs: void 0,
            wpC: this.CurrentDifficulty
        }, t
    }
    GenInfiniteRequestMsg() {
        var t = Protocol_1.Aki.Protocol.wIC.create(),
            e = (t.ORs = ModelManager_1.ModelManager.CreatureModel.GetWorldOwner(), t.F4n = TetrisController_1.TetrisController.GetEntityId(), this.GetCurrentTarget().get(0));
        return t.SMs = void 0 !== e ? Math.min(this.feC.GetScore(), e) : this.feC.GetScore(), t
    }
    GenResult() {
        var t, e, i = {};
        for ([t, e] of this.GetCurrentTarget()) {
            var r = 0 === t ? this.feC.GetScore() : this.geC.GetGem(t);
            i[t.toString()] = Math.min(r, e)
        }
        return i
    }
    peC() {
        this.CeC = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetAllShape()
    }
    GenerateBlocks(t) {
        var i = [],
            r = this.GetBoardOccupancy(),
            s = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetBlocksFromConfig(this.CurrentLevelConfig.Id, this.CurrentRoundIndex);
        const o = [];
        for (let e = 0; e < t; e++) {
            let t = void 0;
            (t = s && s[e] ? s[e] : 0 === (h = this.TeC(r)).length ? this.ReC(this.CeC) : 0 < (n = h.filter(t => !o.includes(t.Id))).length ? this.ReC(n) : this.ReC(h)) && o.push(t.Id);
            var h, n = TetrisUtils_1.TetrisUtils.CreateInstance(t);
            this.beC(r, t), i.push(n)
        }
        return this.LeC(i), i
    }
    TeC(t) {
        var e = [],
            i = t.length,
            r = t[0].length;
        for (const s of this.CeC) this.weC(t, s, i, r) && e.push(s);
        return e
    }
    weC(i, r, t, s) {
        for (let e = 0; e < t; e++)
            for (let t = 0; t < s; t++)
                if (this.PeC(i, r.Matrix, e, t)) return !0;
        return !1
    }
    PeC(i, r, s, o) {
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
    beC(s, o) {
        var t = s.length,
            e = s[0].length;
        for (let r = 0; r < t; r++)
            for (let i = 0; i < e; i++)
                if (this.PeC(s, o.Matrix, r, i)) {
                    var h = o.Matrix.length,
                        n = o.Matrix[0].length;
                    for (let e = 0; e < h; e++)
                        for (let t = 0; t < n; t++) 1 === o.Matrix[e][t] && (s[r + e][i + t] = !0);
                    return
                }
    }
    ReC(t) {
        if (!t || 0 === t.length) return this.CeC[0];
        var e = t.reduce((t, e) => t + e.Weight, 0);
        if (e <= 0) return t[Math.floor(Math.random() * t.length)];
        let i = Math.random() * e;
        for (const r of t)
            if ((i -= r.Weight) < 0) return r;
        return t[t.length - 1]
    }
    LeC(r) {
        if (2 === this.GetGameMode()) {
            const s = this.AeC();
            if (s) {
                const o = TetrisUtils_1.TetrisUtils.GetRandomIndices(s.length, Math.floor(Math.random() * s.length) + 1);
                r.forEach((t, e) => {
                    var i;
                    o.includes(e) ? (r[e] && (i = this.UeC(s), r[e].GemType = i, r[e].ColorId = i, r[e].GemFill = this.xeC(i)), 1 === r[e].GemFill && (i = Math.floor(Math.random() * r[e].Offsets.length), r[e].GemOffSet = i)) : (t.ColorId = Math.floor(6 * Math.random()) + 1, t.GemType = 0)
                })
            }
        } else r.forEach(t => {
            t.ColorId = Math.floor(6 * Math.random()) + 1, t.GemType = 0
        })
    }
    UeC(e) {
        if (this.geC.CurrentGemBag = this.geC.CurrentGemBag.filter(t => e.includes(t)), 0 === this.geC.CurrentGemBag.length) {
            var i = [...e];
            for (let t = i.length - 1; 0 < t; t--) {
                var r = Math.floor(Math.random() * (t + 1));
                [i[t], i[r]] = [i[r], i[t]]
            }
            this.geC.CurrentGemBag = i
        }
        return this.geC.CurrentGemBag.pop()
    }
    xeC(t) {
        var e = this.geC.GetSpawnCount(t);
        return this.geC.SetSpawnCount(t, ++e), e % 5 == 0 ? 2 : 1
    }
    AeC() {
        var t = this.GetCurrentTarget();
        if (t && 0 !== t.size) {
            var e, i, r = [];
            for ([e, i] of t) 0 < i - this.geC.GetGem(e) && r.push(e);
            return r
        }
    }
    GetCurrentGems() {
        return this.geC.GetCurrentGem()
    }
    GetCurrentGem(t) {
        return this.geC.GetCurrentGem().get(t) ?? 0
    }
    GetCurrentScore() {
        return this.feC.GetScore()
    }
    Brp() {
        var t = this.CurrentLevelConfig?.Id;
        t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnTetrisScoreChanged, t, this.GetCurrentScore())
    }
    SetComboCount(t) {
        this.feC.SetComboCount(t, this.CurrentRoundIndex)
    }
    GetScoreModel() {
        return this.feC
    }
    Calculate(t, e, i) {
        return this.feC.Calculate(t, e, i)
    }
    CVc(t) {
        var i = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetTetrisMap(t);
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) this.meC.Cells[e][t] = this.BeC(i[e][t])
    }
    BeC(t) {
        var e = new TetrisPlayData_1.TetrisCellData;
        return t.Block ? (e.Type = 2, e.ColorId = 7) : 0 === t.Color ? e.Type = 0 : (e.Type = 1, e.GemType = t.Gem, e.ColorId = t.Color, e.SealState = t.Seal), e
    }
    CanPlaceShape(t, e, i) {
        for (const o of t) {
            var r = e + o.Row,
                s = i + o.Column;
            if (r < 0 || r >= TerisDefine_1.BOARDROWS || s < 0 || s >= TerisDefine_1.BOARDCOLS) return !1;
            if (this.meC.Cells[r][s].IsOccupied) return !1
        }
        return !0
    }
    PlaceShape(i, r, s) {
        return !!this.CanPlaceShape(i.Offsets, r, s) && (i.Offsets.forEach((t, e) => {
            t = this.meC.Cells[r + t.Row][s + t.Column];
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
                if (!this.meC.Cells[i][t].IsOccupied) {
                    e = !1;
                    break
                } e && t.push(i)
        }
        for (let i = 0; i < TerisDefine_1.BOARDCOLS; i++) {
            let e = !0;
            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++)
                if (!this.meC.Cells[t][i].IsOccupied) {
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
                e = this.meC.Cells[t.Row][t.Column];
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
                if (1 === this.meC.Cells[e][t].Type) return !1;
        return !0
    }
    GetBoardOccupancy() {
        return this.meC.GetBoardOccupancy()
    }
    GetClearAbleRowsAndColsIfPlace(t) {
        var e = this.meC.GetBoardOccupancy(),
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
    dkC() {
        var t = [],
            r = this.meC.Cells;
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++) {
            let e = "";
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) e += r[i][t].IsOccupied ? "1" : "0";
            t.push(e)
        }
        return t
    }
    mkC() {
        return this.hkC <= 0 ? 0 : Math.round((Date.now() - this.hkC) / 1e3)
    }
    Xhp() {
        var t = ModelManager_1.ModelManager.PlayerInfoModel?.GetId() ?? 0;
        this.Qhp = t + "_" + Date.now()
    }
    Yhp() {
        return this.Qhp.length <= 0 && this.Xhp(), this.Qhp
    }
    ckC(t) {
        return t.filter(t => void 0 !== t).map(t => t.ConfigId).join(",")
    }
    gkC() {
        if (2 !== this.GetGameMode()) return "-1";
        var t = this.geC.GetCurrentGem();
        const i = [];
        return t.forEach((t, e) => {
            0 < t && i.push(e + ":" + t)
        }), i.join(",")
    }
    SendStartLogData() {
        var t, e = new LogReportDefine_1.TetrisStartLogEvent,
            i = this.CurrentLevelConfig;
        i && (t = i.Id, e.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId, e.i_inst_id = t, e.i_type = i.Mode, e.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(t) ? 1 : 0, e.s_trace_id = this.Yhp()), LogReportController_1.LogReportController.LogReport(e)
    }
    SendResultLogData(t) {
        var e, i, r = new LogReportDefine_1.TetrisResultLogEvent,
            s = this.CurrentLevelConfig;
        s && (e = s.Id, i = this.dkC(), r.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId, r.i_inst_id = e, r.i_type = s.Mode, r.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(e) ? 1 : 0, r.s_trace_id = this.Yhp(), r.i_if_back = 0 < this.ApC ? 1 : 0, r.i_inst_diff = this.CurrentDifficulty, r.i_result = t, r.i_display_mode = 2 === this.GetGameMode() ? 2 : 1, r.i_get_score = this.feC.GetScore(), r.i_combo_max = this.feC.GetMaxComboCount(), r.o_reward_items_new = this.gkC(), r.i_round = this.pQu, r.i_count = this.lkC, r.i_cost_time = this.mkC(), r.i_first_tab = this._kC, r.i_second_tab = this.ukC, r.o_line_end1 = i[0] ?? "", r.o_line_end2 = i[1] ?? "", r.o_line_end3 = i[2] ?? "", r.o_line_end4 = i[3] ?? "", r.o_line_end5 = i[4] ?? "", r.o_line_end6 = i[5] ?? ""), LogReportController_1.LogReportController.LogReport(r)
    }
    fkC(t, e) {
        t.o_line_start1 = e[0] ?? "", t.o_line_start2 = e[1] ?? "", t.o_line_start3 = e[2] ?? "", t.o_line_start4 = e[3] ?? "", t.o_line_start5 = e[4] ?? "", t.o_line_start6 = e[5] ?? "", t.o_line_start7 = e[6] ?? "", t.o_line_start8 = e[7] ?? "", t.o_line_end1 = e[0] ?? "", t.o_line_end2 = e[1] ?? "", t.o_line_end3 = e[2] ?? "", t.o_line_end4 = e[3] ?? "", t.o_line_end5 = e[4] ?? "", t.o_line_end6 = e[5] ?? "", t.o_line_end7 = e[6] ?? "", t.o_line_end8 = e[7] ?? ""
    }
    SendRoundLogData() {
        var t, e = new LogReportDefine_1.TetrisRoundLogEvent,
            i = this.CurrentLevelConfig;
        i && (i = i.Id, t = this.dkC(), e.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId, e.i_inst_id = i, e.i_type = this.GetGameMode(), e.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(i) ? 1 : 0, e.s_trace_id = this.Yhp(), e.i_if_back = 0 < this.ApC ? 1 : 0, e.i_inst_diff = this.CurrentDifficulty, e.i_round = this.pQu, e.i_result = 0, e.i_display_mode = 2 === this.GetGameMode() ? 2 : 1, e.i_get_score = this.feC.GetScore(), e.if_con_combo = 0 < this.feC.GetComboCount() ? 1 : 0, e.i_combo_max = this.feC.GetComboCount(), e.o_reward_items_new = this.gkC(), e.i_first_tab = this.ukC, e.i_count = this.lkC, e.i_cost_time = this.mkC(), this.fkC(e, t)), LogReportController_1.LogReportController.LogReport(e)
    }
}
exports.TetrisPlayController = TetrisPlayController;
//# sourceMappingURL=TetrisPlayController.js.map