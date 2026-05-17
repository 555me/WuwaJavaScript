"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingGameProxy = void 0;
const CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager");
class GolemHackingGameProxy {
    constructor(t) {
        this.ConfigId = t, this.Size = 3, this.MaxLength = 0, this.CurGridGroup = 0, this.IsCurRow = !0, this.InfoList = [], this.TargetCode = [], this.TryTimeMax = 0, this.CurTime = 0, this.MaxTime = 0, this.CanInteract = !1, this.CurAnswerIndexList = [], this.OfficialAnswer = [], this.HelpTipsInfo = [], this.HasBroadcastTryTime = !1, this.IsRestart = !1, this.CacheResult = !1, this.IsCodePressing = !1, this.IsMatrixPressing = !1, this.MatrixPressingTime = 0, this.ResetMatrixCallback = void 0, this.StartMatrixTickCallback = void 0, this.StopMatrixTickCallback = void 0, this.ResetCodeCallback = void 0, this.HoverMatrixCallback = void 0, this.UnHoverMatrixCallback = void 0, this.EnterCodeCallback = void 0, this.HoverCodeCallback = void 0, this.UnHoverCodeCallback = void 0, this.OnGameplaySuccessCallback = void 0, this.OnGetHelpTips = void 0
    }
    Init() {
        var t = ConfigManager_1.ConfigManager.GolemHackingConfig.GetPlayConfig(this.ConfigId);
        this.MaxTime = t.CountDown, this.MaxLength = t.CodeBufferSize;
        for (const r of t.TargetCodes) {
            var i = r.split(" ");
            this.TargetCode.push(i)
        }
        this.TryTimeMax = t.FailThreshold;
        var s = JSON.parse(t.CodeMatrix);
        if (s) {
            this.Size = s.MatrixSize;
            for (let t = 0; t < s.PresetCodes.length; t++) {
                var e = s.PresetCodes[t],
                    h = {
                        Code: e.Code,
                        Index: t,
                        IsUsed: !1,
                        IsHovering: !1
                    };
                if (e.IsCorrect && e.Order && 0 < e.Order) {
                    if (e.Order > this.OfficialAnswer.length)
                        for (let t = this.OfficialAnswer.length; t < e.Order; t++) this.OfficialAnswer.push(0);
                    this.OfficialAnswer[e.Order - 1] = t
                }
                this.InfoList.push(h)
            }
        }
    }
    Reset() {
        this.IsRestart = !0, this.CurGridGroup = 0, this.IsCurRow = !0;
        for (const t of this.InfoList) t.IsUsed = !1;
        this.CurAnswerIndexList.length = 0, this.CurTime = 0, this.TryTimesAdd(), this.ResetMatrixCallback && this.ResetMatrixCallback(), this.ResetCodeCallback && this.ResetCodeCallback(), this.CurTime = 0
    }
    TryTimesAdd() {
        this.AddTryTime() >= this.TryTimeMax && !this.HasBroadcastTryTime && (this.HasBroadcastTryTime = !0)
    }
    GetPadSize() {
        return this.Size
    }
    GetNeedTick() {
        return 0 < this.MaxTime
    }
    GetMaxTime() {
        return this.MaxTime
    }
    GetMaxLength() {
        return this.MaxLength
    }
    GetHelpTipsInfo() {
        return 0 === this.HelpTipsInfo.length && this.OnGetHelpTips && (this.HelpTipsInfo = this.OnGetHelpTips()), this.HelpTipsInfo
    }
    GetGridInfoMatrix() {
        var i = [];
        for (let t = 0; t < this.Size; t++) i.push([]);
        for (let t = 0; t < this.InfoList.length; t++) i[t % this.Size].push(this.InfoList[t]);
        return i
    }
    OnClickedGrid(t) {
        this.IsCurRow = !this.IsCurRow;
        let i = 0;
        i = this.IsCurRow ? Math.floor(t / this.Size) : t % this.Size, 0 === this.CurAnswerIndexList.length && this.GetNeedTick() && this.StartMatrixTickCallback && this.StartMatrixTickCallback(), this.CurAnswerIndexList.push(t);
        var s = [];
        for (const h of this.CurAnswerIndexList) {
            var e = this.InfoList[h];
            s.push(e.Code)
        }
        return this.Dup(s), [this.CurGridGroup = i, this.IsCurRow]
    }
    Dup(t) {
        t = this.xup(t);
        let i = 0,
            s = 0;
        for (const r of t) i += 1 === r.State ? 1 : 0, s += 2 === r.State ? 1 : 0;
        if (i === t.length ? this.OnOneTurnEndBeforeAnim(!0) : 0 < s && this.OnOneTurnEndBeforeAnim(!1), this.EnterCodeCallback) {
            var e = [];
            for (const o of this.CurAnswerIndexList) {
                var h = this.InfoList[o];
                e.push(h.Code)
            }
            this.EnterCodeCallback(e, t)
        }
        this.OnUnHoveredMatrixGrid()
    }
    OnOneTurnEndBeforeAnim(t) {
        this.CacheResult = t, this.StopMatrixTickCallback && this.StopMatrixTickCallback()
    }
    OnOneTurnEndAfterAnim() {
        this.OnOneTurnEnd(this.CacheResult)
    }
    OnOneTurnEnd(t) {
        t = {
            IsSuccess: t,
            CloseCallback: t ? this.OnGameplaySuccessCallback : () => {
                this.Reset()
            }
        };
        UiManager_1.UiManager.OpenView("GolemHackingResultPop", t)
    }
    InitCodePanelInfo() {
        this.Dup([])
    }
    NeedHelpBtn() {
        return this.GetTryTime() >= this.TryTimeMax
    }
    GetTryTime() {
        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GolemCrack),
            i = t.Get(this.ConfigId);
        return void 0 === i ? (t.Set(this.ConfigId, 0), 0) : i
    }
    AddTryTime() {
        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GolemCrack),
            i = (t.Get(this.ConfigId) ?? 0) + 1;
        return t.Set(this.ConfigId, i), i
    }
    xup(t) {
        var i = [];
        for (const s of this.TargetCode) i.push(this.Bup(s, t));
        return i
    }
    Bup(s, e) {
        var i = {
                Code: [],
                State: 0
            },
            h = s.length,
            r = e.length;
        let o = -1;
        for (let t = 0; t < r; t++) {
            var n = e.slice(t, t + Math.min(h, r - t)),
                a = s.slice(0, Math.min(n.length, h));
            let i = !0;
            for (let t = 0; t < n.length; t++)
                if (n[t] !== a[t]) {
                    i = !1;
                    break
                } if (i) {
                o = t;
                break
            }
        }
        var d = this.GetMaxLength();
        (o = -1 === o ? r : o) + h <= r ? i.State = 1 : i.State = o + h <= d ? 0 : 2;
        for (let t = 0; t < Math.min(o, d - h); t++) i.Code.push({
            Code: "",
            Correct: !1,
            BarState: i.State,
            AnimIndex: 0
        });
        for (const v of s) {
            var t = i.Code.length < r ? e[i.Code.length] : void 0,
                t = {
                    Code: v,
                    Correct: t === v && 2 !== i.State,
                    BarState: i.State,
                    AnimIndex: 0
                };
            i.Code.push(t)
        }
        return i
    }
    GetIndexPos(t) {
        return [this.IsCurRow ? t % this.Size : Math.floor(t / this.Size), this.IsCurRow]
    }
    GetIndexDistance(t) {
        return Math.floor(t / this.Size) + t % this.Size
    }
    SetCanInteractive(t) {
        this.CanInteract = t
    }
    CheckCanInteractive() {
        var t = this.CanInteract && this.CurAnswerIndexList.length < this.MaxLength;
        return (this.MaxTime <= 0 || this.CurTime < this.MaxTime) && t
    }
    CheckMatrixBtnSelfInteractive(t) {
        return (this.IsCurRow ? Math.floor(t / this.Size) : t % this.Size) === this.CurGridGroup
    }
    CheckCodeBtnSelfInteractive(t) {
        return t === this.CurAnswerIndexList.length
    }
    AddCurrentTime(t) {
        t /= CommonDefine_1.MILLIONSECOND_PER_SECOND, this.CurTime = Math.min(this.MaxTime, this.CurTime + t), t = this.MaxTime - this.CurTime;
        return t <= 0 && this.OnOneTurnEnd(!1), [t, this.MaxTime]
    }
    GetRealHoverIndex(t, i) {
        var s = this.IsCurRow ? Math.floor(t / this.Size) : t % this.Size;
        return t + (this.CurGridGroup - s) * (this.IsCurRow ? this.Size : 1)
    }
    OnHoveredMatrixGrid(t) {
        var i;
        this.HoverMatrixCallback && (t = this.GetRealHoverIndex(t, !1), t = this.InfoList[t], (i = this.CurAnswerIndexList.length) >= this.GetMaxLength() || this.HoverMatrixCallback(i, t.IsUsed ? "" : t.Code))
    }
    OnUnHoveredMatrixGrid() {
        this.UnHoverMatrixCallback && this.UnHoverMatrixCallback()
    }
    OnHoveredCodeGrid(t) {
        this.HoverCodeCallback && this.HoverCodeCallback(t)
    }
    OnUnHoveredCodeGrid() {
        this.UnHoverCodeCallback && this.UnHoverCodeCallback()
    }
}
exports.GolemHackingGameProxy = GolemHackingGameProxy;
//# sourceMappingURL=GolemHackingGameProxy.js.map