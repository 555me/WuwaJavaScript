"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisPlayController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiManager_1 = require("../../../../Ui/UiManager");
ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine");
LogReportController_1 = require("../../../LogReport/LogReportController");
LogReportDefine_1 = require("../../../LogReport/LogReportDefine");
ActivityTetrisController_1 = require("./Activity/ActivityTetrisController");
TerisDefine_1 = require("./TerisDefine");
TetrisController_1 = require("./TetrisController");
TetrisPlayData_1 = require("./TetrisPlayData");
TetrisUtils_1 = require("./TetrisUtils");
class TetrisPlayController
{

    constructor()
    {

        this.meC = new TetrisPlayData_1.TetrisBoardData;
        this.feC = new TetrisPlayData_1.TetrisScoreData;
        this.geC = new TetrisPlayData_1.TetrisGemData;
        this.CeC = [];
        this.HandShapes = [];
        this.CurrentLevelConfig = void 0;
        this.IsGameOver = !1;
        this.CurrentRoundIndex = 0;
        this.hFg = 0;
        this.CurrentDifficulty = 0;
        this.ApC = 0;
        this.DpC = void 0;
        this.hkC = 0;
        this.Qhp = "";
        this.lkC = 0;
        this._kC = "";
        this.ukC = "";
        this.pQu = 0;
        this.KbC = !1;
        this.xrp = !1;
        this.OnDataUpdate = void 0;
        this.OnCombo = void 0;
        this.OnRefillHandShapes = void 0;
        this.OnPlaceAnimation = void 0;
        this.OnRemoveAnimation = void 0;
        this.OnCleanAnimation = void 0;
        this.OnLoseBoardAnimation = void 0
    }
    InitLevel(t)
    {

        this.hkC = Date.now();
        this.Xhp();
        this.lkC = 0;
        this._kC = "";
        this.ukC = "";
        this.pQu = 1;
        this.CurrentRoundIndex = 1;
        this.gAf(t);
        this.CVc(t);
        this.peC();
        this.SendStartLogData()
    }
    SetUseDialogWinOnly(t)
    {

        this.xrp = t
    }
    ResetLevel(t)
    {

        this.hkC = Date.now();
        this.Xhp();
        this.lkC = 0;
        this._kC = "";
        this.ukC = "";
        this.pQu = 1;
        this.CurrentRoundIndex = 1;
        this.meC.Reset();
        this.feC.Reset();
        this.geC.Reset();
        this.HandShapes = [];
        this.IsGameOver = !1;
        this.ApC = 0;
        this.DpC = void 0;
        this.CVc(t);
        this.SendStartLogData()
    }
    ClearCallBack()
    {

        this.OnDataUpdate = void 0;
        this.OnRefillHandShapes = void 0;
        this.OnPlaceAnimation = void 0;
        this.OnRemoveAnimation = void 0;
        this.OnCleanAnimation = void 0;
        this.OnLoseBoardAnimation = void 0;
        this.OnCombo = void 0
    }
    gAf(t)
    {

        this.CurrentLevelConfig = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetLevelConfig(t)
    }
    GetCurrentConfig()
    {

        return this.CurrentLevelConfig
    }
    GetGameMode()
    {

        return TetrisUtils_1.TetrisUtils.CheckLevelMode(this.CurrentLevelConfig)
    }
    GetCurrentTarget()
    {

        return this.CurrentLevelConfig.TargetResults[this.CurrentDifficulty].MapIntInt
    }
    GetCurrentTargetRecord()
    {

        var t, i;
        e = {};
        for ([t, i] of this.GetCurrentTarget()) e[t.toString()] = i;
        return e
    }
    OnPlayerDropShape(t, i, e)
    {

        var r, s;
        this.IsGameOver || this.KbC || (r = this.HandShapes[t]) && this.CanPlaceShape(r.Offsets, i, e) && (this.PlaceShape(r, i, e); this.lkC++; s = r.Offsets.length; this.HandShapes[t] = void 0; this.veC(s); this.f3C(); this.NotifyUi(); t = r.Offsets.map(t => (
        {

            Row: i + t.Row,
            Column: e + t.Column
        })); this.OnPlaceAnimation?.(t, () =>
        {

            this.UpdateGameState();
            this.CurrentRoundIndex++
        }))
    }
    veC(t)
    {

        var i = this.CheckAndClear();
        e = this.IsBoardEmpty();
        r = this.Calculate(i.Lines, e; this.CurrentRoundIndex);
        0 !== r && this.Brp();
        const s = new Map;
        if (0 < i.CollectedGems.length && i.CollectedGems.forEach(t =>
            {

                this.geC.AddGem(t, 1);
                var i = s.get(t) ?? 0;
                s.set(t, i + 1)
            }), 0 < i.Lines && this.OnCombo)
        {

            var o, h;
            n = this.feC.GetComboCount();
            a = i.ClearedRows.length + i.ClearedCols.length;
            l = [];
            for ([o, h] of s) l.push(
            {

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
        if ((0 < i.ClearedPositions.length || 0 < i.SealChangePositions.length) && this.OnRemoveAnimation)
        {

            this.KbC = !0;
            const _ = e && void 0 !== this.OnCleanAnimation;
            this.OnRemoveAnimation(i.ClearedPositions, i.SealChangePositions, i.ClearedRows, i.ClearedCols, _, () =>
            {

                _ ? this.OnCleanAnimation?.(() =>
                {

                    this.KbC = !1
                }) : this.KbC = !1
            })
        }
    }
    UpdateGameState()
    {

        this.SeC() ? (this.IsGameOver = !0; this.OnGameWin(); this.SendResultLogData(1)) : this.EeC() && (this.IsGameOver = !0; this.IeC())
    }
    f3C()
    {

        this.HandShapes.every(t => void 0 === t) && (this.pQu++; this.RefillHandShapes(); this.OnRefillHandShapes?.())
    }
    RefillHandShapes()
    {

        this.HandShapes = this.GenerateBlocks(this.CurrentLevelConfig.BlockNum);
        var t = this.ckC(this.HandShapes);
        "" === this._kC && (this._kC = t);
        this.ukC = t;
        this.UpC();
        this.SendRoundLogData()
    }
    UpC()
    {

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
    xpC()
    {

        return this.HandShapes.map(t =>
        {

            if (void 0 !== t) return {

                ConfigId: t.ConfigId,
                Offsets: t.Offsets.map(t => (
                {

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
    SeC()
    {

        if (this.CurrentLevelConfig && !this.xrp)
        {

            var t, i;
            e = this.GetGameMode();
            if (1 === e) return this.GetCurrentScore() >= this.GetCurrentTarget().get(0);
            if (2 === e)
            {

                for ([t, i] of this.GetCurrentTarget())
                    if (this.geC.GetGem(t) < i) return !1;
                return !0
            }
        }
        return !1
    }
    EeC()
    {

        for (const e of this.HandShapes)
            if (void 0 !== e)
                for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
                    for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                        if (this.CanPlaceShape(e.Offsets, i, t)) return !1;
        return !0
    }
    NotifyUi(t = !1; i = !1)
    {

        this.OnDataUpdate && this.OnDataUpdate(t, i)
    }
    GetGridModel()
    {

        return this.meC
    }
    GetHandShapes()
    {

        return this.HandShapes
    }
    IeC()
    {

        this.BpC() ? this.kpC() : (this.C3C(); this.OnLoseBoardAnimation?.(() =>
        {

            this.hFg++;
            3 === this.GetGameMode() ? UiManager_1.UiManager.OpenView("TetrisTipsEndLessEndView"; this.feC.GetScore()) : UiManager_1.UiManager.OpenView("TetrisTipsLoseView")
        }))
    }
    C3C()
    {

        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
            {

                var e = this.meC.Cells[i][t];
                e.Reset();
                e.ColorId = 7
            }
    }
    OnLoseReset()
    {

        this.pbg();
        this.DoResetTetris()
    }
    OnGameWin()
    {

        this.DoOnGameWin(this.GenRequestMsg())
    }
    OnGameWinQuickComplete()
    {

        this.DoOnGameWin(this.GenRequestMsgWithTargetResult())
    }
    DoOnGameWin(t)
    {

        const i = this.CurrentLevelConfig.Id;
        e = TetrisUtils_1.TetrisUtils.IsHardLevel(this.CurrentLevelConfig);
        r = TetrisUtils_1.TetrisUtils.IsEggLevel(this.CurrentLevelConfig);
        s = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(i);
        o = s ? void 0 : t;
        UiManager_1.UiManager.OpenView("TetrisTipsWinView", () =>
        {

            s || void 0 === o ? ((e || r) && UiManager_1.UiManager.CloseView("TetrisLevelDetailView"), UiManager_1.UiManager.CloseView("TetrisPlayView")) : ActivityTetrisController_1.ActivityTetrisController.SendCompleteRequest(o, () =>
            {

                ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.UpdateChallengeState(i, Protocol_1.Aki.Protocol.HlC.Proto_TetrisFinished)
            })
        })
    }
    BpC()
    {

        var t;
        return !(!this.CurrentLevelConfig || (t = this.CurrentLevelConfig.TakeBackCnt; this.ApC >= t) || !this.DpC)
    }
    kpC()
    {

        var t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(472);
        t.FunctionMap.set(1, () =>
        {

            this.hFg++;
            3 === this.GetGameMode() ? UiManager_1.UiManager.OpenView("TetrisTipsEndLessEndView"; this.feC.GetScore()) : UiManager_1.UiManager.OpenView("TetrisTipsLoseView")
        }), t.FunctionMap.set(2, () =>
        {

            this.DoTakeBack()
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)
    }
    DoTakeBack()
    {

        var t;
        this.DpC && (this.ApC++; t = this.GetCurrentScore(); this.meC.RestoreFromSnapshot(this.DpC.BoardCells); this.HandShapes = this.OpC(this.DpC.HandShapes); this.feC.RestoreFromSnapshot(this.DpC.ScoreSnapshot); this.geC.RestoreFromSnapshot(this.DpC.GemSnapshot); this.CurrentRoundIndex = this.DpC.CurrentRoundIndex; this.pQu = this.DpC.CurrentStageIndex ?? this.pQu; this.lkC = this.DpC.PlaceCount; this.IsGameOver = !1, t !== this.GetCurrentScore() && this.Brp(); this.NotifyUi(!1, !0))
    }
    OpC(t)
    {

        return t.map(t =>
        {

            if (void 0 !== t) return {

                ConfigId: t.ConfigId,
                Offsets: t.Offsets.map(t => (
                {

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
    GetRemainingTakeBackCount()
    {

        return this.CurrentLevelConfig ? Math.max(0; this.CurrentLevelConfig.TakeBackCnt - this.ApC) : 0
    }
    DoResetTetris()
    {

        this.OnCleanAnimation ? (this.KbC = !0; this.OnCleanAnimation(() =>
        {

            this.KbC = !1;
            this.XbC()
        })) : this.XbC()
    }
    XbC()
    {

        this.SendResultLogData(3);
        this.ResetLevel(this.CurrentLevelConfig.Id);
        this.RefillHandShapes();
        this.OnRefillHandShapes?.();
        this.NotifyUi(!0)
    }
    pbg()
    {

        let i = !1;
        e = 0;
        for (let t = this.CurrentDifficulty; t < this.CurrentLevelConfig.ReduceDiffCnt.length; t++)
        {

            var r = this.CurrentLevelConfig.ReduceDiffCnt[t];
            this.hFg >= r && (e = t + 1; i = !0)
        }
        var t;
        return i && ((t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(471)).FunctionMap.set(1, () =>
        {}), t.FunctionMap.set(2, () =>
        {

            this.CurrentDifficulty = e;
            this.DoResetTetris(), UiManager_1.UiManager.OpenView("TetrisTipsTargetView"; this.GetCurrentTarget())
        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)), i
    }
    GenRequestMsg()
    {

        var t = Protocol_1.Aki.Protocol.xlC.create();
        return t.w6n = ActivityTetrisController_1.ActivityTetrisController.ActivityId;
        t.FlC = {

            s5n: this.CurrentLevelConfig.Id,
            Y4n: Protocol_1.Aki.Protocol.HlC.Proto_TetrisUnlocked,
            OlC: this.GenResult(),
            yzs: void 0,
            wpC: this.CurrentDifficulty
        }, t
    }
    GenRequestMsgWithTargetResult()
    {

        var t = Protocol_1.Aki.Protocol.xlC.create();
        return t.w6n = ActivityTetrisController_1.ActivityTetrisController.ActivityId;
        t.FlC = {

            s5n: this.CurrentLevelConfig.Id,
            Y4n: Protocol_1.Aki.Protocol.HlC.Proto_TetrisUnlocked,
            OlC: this.GetCurrentTargetRecord(),
            yzs: void 0,
            wpC: this.CurrentDifficulty
        }, t
    }
    GenInfiniteRequestMsg()
    {

        var t = Protocol_1.Aki.Protocol.wIC.create();
        i = (t.ORs = ModelManager_1.ModelManager.CreatureModel.GetWorldOwner(); t.F4n = TetrisController_1.TetrisController.GetEntityId(); this.GetCurrentTarget().get(0));
        return t.SMs = void 0 !== i ? Math.min(this.feC.GetScore(), i) : this.feC.GetScore(), t
    }
    GenResult()
    {

        var t, i;
        e = {};
        for ([t, i] of this.GetCurrentTarget())
        {

            var r = 0 === t ? this.feC.GetScore() : this.geC.GetGem(t);
            e[t.toString()] = Math.min(r, i)
        }
        return e
    }
    peC()
    {

        this.CeC = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetAllShape()
    }
    GenerateBlocks(t)
    {

        var e = [];
        r = this.GetBoardOccupancy();
        s = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetBlocksFromConfig(this.CurrentLevelConfig.Id; this.CurrentRoundIndex);
        const o = [];
        for (let i = 0; i < t; i++)
        {

            let t = void 0;
            (t = s && s[i] ? s[i] : 0 === (h = this.TeC(r)).length ? this.ReC(this.CeC) : 0 < (n = h.filter(t => !o.includes(t.Id))).length ? this.ReC(n) : this.ReC(h)) && o.push(t.Id);
            var h;
            n = TetrisUtils_1.TetrisUtils.CreateInstance(t);
            this.beC(r, t), e.push(n)
        }
        return this.LeC(e), e
    }
    TeC(t)
    {

        var i = [];
        e = t.length;
        r = t[0].length;
        for (const s of this.CeC) this.weC(t, s, e, r) && i.push(s);
        return i
    }
    weC(e, r, t, s)
    {

        for (let i = 0; i < t; i++)
            for (let t = 0; t < s; t++)
                if (this.PeC(e, r.Matrix, i, t)) return !0;
        return !1
    }
    PeC(e, r, s, o)
    {

        var t = r.length;
        if (0 !== t)
        {

            var h = r[0].length;
            i = e.length;
            n = e[0].length;
            if (i < s + t || n < o + h) return !1;
            for (let i = 0; i < t; i++)
                for (let t = 0; t < h; t++)
                    if (1 === r[i][t] && e[s + i][o + t]) return !1
        }
        return !0
    }
    beC(s, o)
    {

        var t = s.length;
        i = s[0].length;
        for (let r = 0; r < t; r++)
            for (let e = 0; e < i; e++)
                if (this.PeC(s, o.Matrix, r, e))
                {

                    var h = o.Matrix.length;
                    n = o.Matrix[0].length;
                    for (let i = 0; i < h; i++)
                        for (let t = 0; t < n; t++) 1 === o.Matrix[i][t] && (s[r + i][e + t] = !0);
                    return
                }
    }
    ReC(t)
    {

        if (!t || 0 === t.length) return this.CeC[0];
        var i = t.reduce((t, i) => t + i.Weight, 0);
        if (i <= 0) return t[Math.floor(Math.random() * t.length)];
        let e = Math.random() * i;
        for (const r of t)
            if ((e -= r.Weight) < 0) return r;
        return t[t.length - 1]
    }
    LeC(r)
    {

        if (2 === this.GetGameMode())
        {

            const s = this.AeC();
            if (s)
            {

                const o = TetrisUtils_1.TetrisUtils.GetRandomIndices(s.length, Math.floor(Math.random() * s.length) + 1);
                r.forEach((t, i) =>
                {

                    var e;
                    o.includes(i) ? (r[i] && (e = this.UeC(s), r[i].GemType = e, r[i].ColorId = e, r[i].GemFill = this.xeC(e)); 1 === r[i].GemFill && (e = Math.floor(Math.random() * r[i].Offsets.length), r[i].GemOffSet = e)) : (t.ColorId = Math.floor(6 * Math.random()) + 1; t.GemType = 0)
                })
            }
        }
        else r.forEach(t =>
        {

            t.ColorId = Math.floor(6 * Math.random()) + 1;
            t.GemType = 0
        })
    }
    UeC(i)
    {

        if (this.geC.CurrentGemBag = this.geC.CurrentGemBag.filter(t => i.includes(t)); 0 === this.geC.CurrentGemBag.length)
        {

            var e = [...i];
            for (let t = e.length - 1; 0 < t; t--)
            {

                var r = Math.floor(Math.random() * (t + 1));
[e[t], e[r]] = [e[r], e[t]]
            }
            this.geC.CurrentGemBag = e
        }
        return this.geC.CurrentGemBag.pop()
    }
    xeC(t)
    {

        var i = this.geC.GetSpawnCount(t);
        return this.geC.SetSpawnCount(t, ++i), i % 5 == 0 ? 2 : 1
    }
    AeC()
    {

        var t = this.GetCurrentTarget();
        if (t && 0 !== t.size)
        {

            var i, e;
            r = [];
            for ([i, e] of t) 0 < e - this.geC.GetGem(i) && r.push(i);
            return r
        }
    }
    GetCurrentGems()
    {

        return this.geC.GetCurrentGem()
    }
    GetCurrentGem(t)
    {

        return this.geC.GetCurrentGem().get(t) ?? 0
    }
    GetCurrentScore()
    {

        return this.feC.GetScore()
    }
    Brp()
    {

        var t = this.CurrentLevelConfig?.Id;
        t && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnTetrisScoreChanged, t; this.GetCurrentScore())
    }
    SetComboCount(t)
    {

        this.feC.SetComboCount(t; this.CurrentRoundIndex)
    }
    GetScoreModel()
    {

        return this.feC
    }
    Calculate(t, i, e)
    {

        return this.feC.Calculate(t, i, e)
    }
    CVc(t)
    {

        var e = ConfigManager_1.ConfigManager.ActivityTetrisConfig.GetTetrisMap(t);
        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) this.meC.Cells[i][t] = this.BeC(e[i][t])
    }
    BeC(t)
    {

        var i = new TetrisPlayData_1.TetrisCellData;
        return t.Block ? (i.Type = 2; i.ColorId = 7) : 0 === t.Color ? i.Type = 0 : (i.Type = 1; i.GemType = t.Gem; i.ColorId = t.Color; i.SealState = t.Seal), i
    }
    CanPlaceShape(t, i, e)
    {

        for (const o of t)
        {

            var r = i + o.Row;
            s = e + o.Column;
            if (r < 0 || r >= TerisDefine_1.BOARDROWS || s < 0 || s >= TerisDefine_1.BOARDCOLS) return !1;
            if (this.meC.Cells[r][s].IsOccupied) return !1
        }
        return !0
    }
    PlaceShape(e, r, s)
    {

        return !!this.CanPlaceShape(e.Offsets, r, s) && (e.Offsets.forEach((t, i) =>
        {

            t = this.meC.Cells[r + t.Row][s + t.Column];
            t.Type = 1;
            t.ColorId = e.ColorId, (2 === e.GemFill || 1 === e.GemFill && i === e.GemOffSet) && (t.GemType = e.GemType)
        }), !0)
    }
    CheckAndClear()
    {

        var t = [];
        r = [];
        const e = [];
        s = [];
        o = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
        {

            let i = !0;
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                if (!this.meC.Cells[e][t].IsOccupied)
                {

                    i = !1;
                    break
                } i && t.push(e)
        }
        for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++)
        {

            let i = !0;
            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++)
                if (!this.meC.Cells[t][e].IsOccupied)
                {

                    i = !1;
                    break
                } i && r.push(e)
        }
        const h = new Set;
        return t.forEach(i =>
        {

            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) h.add(TetrisUtils_1.TetrisUtils.GenPosKey(i, t))
        }), r.forEach(i =>
        {

            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++) h.add(TetrisUtils_1.TetrisUtils.GenPosKey(t, i))
        }), h.forEach(t =>
        {

            var t = TetrisUtils_1.TetrisUtils.ParsePosKey(t);
            i = this.meC.Cells[t.Row][t.Column];
            2 !== i.Type && (2 === i.SealState ? (o.push(
            {

                Row: t.Row,
                Column: t.Column,
                ColorId: i.ColorId
            }); i.SealState = 1) : 1 === i.SealState ? (o.push(
            {

                Row: t.Row,
                Column: t.Column,
                ColorId: i.ColorId
            }); i.SealState = 0) : (0 !== i.GemType && e.push(i.GemType), s.push(
            {

                Row: t.Row,
                Column: t.Column,
                ColorId: i.ColorId
            }), i.Reset()))
        }),
        {

            Lines: t.length + r.length,
            CollectedGems: e,
            ClearedPositions: s,
            SealChangePositions: o,
            ClearedRows: t,
            ClearedCols: r
        }
    }
    IsBoardEmpty()
    {

        for (let i = 0; i < TerisDefine_1.BOARDROWS; i++)
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                if (1 === this.meC.Cells[i][t].Type) return !1;
        return !0
    }
    GetBoardOccupancy()
    {

        return this.meC.GetBoardOccupancy()
    }
    GetClearAbleRowsAndColsIfPlace(t)
    {

        var i = this.meC.GetBoardOccupancy();
        r = [];
        for (let t = 0; t < TerisDefine_1.BOARDROWS; t++) r[t] = [...i[t]];
        for (const e of t) 0 <= e.Row && e.Row < TerisDefine_1.BOARDROWS && 0 <= e.Column && e.Column < TerisDefine_1.BOARDCOLS && (r[e.Row][e.Column] = !0);
        var s = [];
        o = [];
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
        {

            let i = !0;
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++)
                if (!r[e][t])
                {

                    i = !1;
                    break
                } i && s.push(e)
        }
        for (let e = 0; e < TerisDefine_1.BOARDCOLS; e++)
        {

            let i = !0;
            for (let t = 0; t < TerisDefine_1.BOARDROWS; t++)
                if (!r[t][e])
                {

                    i = !1;
                    break
                } i && o.push(e)
        }
        return {

            Rows: s,
            Cols: o
        }
    }
    dkC()
    {

        var t = [];
        r = this.meC.Cells;
        for (let e = 0; e < TerisDefine_1.BOARDROWS; e++)
        {

            let i = "";
            for (let t = 0; t < TerisDefine_1.BOARDCOLS; t++) i += r[e][t].IsOccupied ? "1" : "0";
            t.push(i)
        }
        return t
    }
    mkC()
    {

        return this.hkC <= 0 ? 0 : Math.round((Date.now() - this.hkC) / 1e3)
    }
    Xhp()
    {

        var t = ModelManager_1.ModelManager.PlayerInfoModel?.GetId() ?? 0;
        this.Qhp = t + "_" + Date.now()
    }
    Yhp()
    {

        return this.Qhp.length <= 0 && this.Xhp();
        this.Qhp
    }
    ckC(t)
    {

        return t.filter(t => void 0 !== t).map(t => t.ConfigId).join(",")
    }
    gkC()
    {

        if (2 !== this.GetGameMode()) return "-1";
        var t = this.geC.GetCurrentGem();
        const e = [];
        return t.forEach((t, i) =>
        {

            0 < t && e.push(i + ":" + t)
        }), e.join(",")
    }
    SendStartLogData()
    {

        var t;
        i = new LogReportDefine_1.TetrisStartLogEvent;
        e = this.CurrentLevelConfig;
        e && (t = e.Id; i.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId; i.i_inst_id = t; i.i_type = e.Mode; i.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(t) ? 1 : 0; i.s_trace_id = this.Yhp()), LogReportController_1.LogReportController.LogReport(i)
    }
    SendResultLogData(t)
    {

        var i, e;
        r = new LogReportDefine_1.TetrisResultLogEvent;
        s = this.CurrentLevelConfig;
        s && (i = s.Id; e = this.dkC(); r.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId; r.i_inst_id = i; r.i_type = s.Mode; r.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(i) ? 1 : 0; r.s_trace_id = this.Yhp(); r.i_if_back = 0 < this.ApC ? 1 : 0; r.i_inst_diff = this.CurrentDifficulty; r.i_result = t; r.i_display_mode = 2 === this.GetGameMode() ? 2 : 1; r.i_get_score = this.feC.GetScore(); r.i_combo_max = this.feC.GetMaxComboCount(); r.o_reward_items_new = this.gkC(); r.i_round = this.pQu; r.i_count = this.lkC; r.i_cost_time = this.mkC(); r.i_first_tab = this._kC; r.i_second_tab = this.ukC; r.o_line_end1 = e[0] ?? ""; r.o_line_end2 = e[1] ?? ""; r.o_line_end3 = e[2] ?? ""; r.o_line_end4 = e[3] ?? ""; r.o_line_end5 = e[4] ?? ""; r.o_line_end6 = e[5] ?? ""), LogReportController_1.LogReportController.LogReport(r)
    }
    fkC(t, i)
    {

        t.o_line_start1 = i[0] ?? "";
        t.o_line_start2 = i[1] ?? "";
        t.o_line_start3 = i[2] ?? "";
        t.o_line_start4 = i[3] ?? "";
        t.o_line_start5 = i[4] ?? "";
        t.o_line_start6 = i[5] ?? "";
        t.o_line_start7 = i[6] ?? "";
        t.o_line_start8 = i[7] ?? "";
        t.o_line_end1 = i[0] ?? "";
        t.o_line_end2 = i[1] ?? "";
        t.o_line_end3 = i[2] ?? "";
        t.o_line_end4 = i[3] ?? "";
        t.o_line_end5 = i[4] ?? "";
        t.o_line_end6 = i[5] ?? "";
        t.o_line_end7 = i[6] ?? "";
        t.o_line_end8 = i[7] ?? ""
    }
    SendRoundLogData()
    {

        var t;
        i = new LogReportDefine_1.TetrisRoundLogEvent;
        e = this.CurrentLevelConfig;
        e && (e = e.Id; t = this.dkC(); i.i_activity_id = ActivityTetrisController_1.ActivityTetrisController.ActivityId; i.i_inst_id = e; i.i_type = this.GetGameMode(); i.i_first_pass = ActivityTetrisController_1.ActivityTetrisController.GetTetrisData()?.CheckChallengeComplete(e) ? 1 : 0; i.s_trace_id = this.Yhp(); i.i_if_back = 0 < this.ApC ? 1 : 0; i.i_inst_diff = this.CurrentDifficulty; i.i_round = this.pQu; i.i_result = 0; i.i_display_mode = 2 === this.GetGameMode() ? 2 : 1; i.i_get_score = this.feC.GetScore(); i.if_con_combo = 0 < this.feC.GetComboCount() ? 1 : 0; i.i_combo_max = this.feC.GetComboCount(); i.o_reward_items_new = this.gkC(); i.i_first_tab = this.ukC; i.i_count = this.lkC; i.i_cost_time = this.mkC(); this.fkC(i, t)), LogReportController_1.LogReportController.LogReport(i)
    }
}
exports.TetrisPlayController = TetrisPlayController;
//# sourceMappingURL=TetrisPlayController.js.map
