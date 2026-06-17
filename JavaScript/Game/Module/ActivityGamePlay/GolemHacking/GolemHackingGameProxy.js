"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.GolemHackingGameProxy = void 0;
const CommonDefine_1 = require("../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
TimeUtil_1 = require("../../../Common/TimeUtil");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
UiManager_1 = require("../../../Ui/UiManager");
ActivityControllerHolder_1 = require("../../Activity/ActivityControllerHolder");
LogReportDefine_1 = require("../../LogReport/LogReportDefine");
class GolemHackingGameProxy
{

    constructor(t)
    {

        this.ConfigId = t;
        this.Size = 3;
        this.MaxLength = 0;
        this.CurGridGroup = 0;
        this.IsCurRow = !0;
        this.InfoList = [];
        this.TargetCode = [];
        this.TryTimeMax = 0;
        this.CurTime = 0;
        this.MaxTime = 0;
        this.CanInteract = !1;
        this.CurAnswerIndexList = [];
        this.OfficialAnswer = [];
        this.HelpTipsInfo = [];
        this.HasBroadcastTryTime = !1;
        this.IsRestart = !1;
        this.ResetCount = 0;
        this.FailCount = 0;
        this.CacheResult = !1;
        this.IsCodePressing = !1;
        this.IsMatrixPressing = !1;
        this.MatrixPressingTime = 0;
        this.ResetMatrixCallback = void 0;
        this.StartMatrixTickCallback = void 0;
        this.StopMatrixTickCallback = void 0;
        this.ResetCodeCallback = void 0;
        this.HoverMatrixCallback = void 0;
        this.UnHoverMatrixCallback = void 0;
        this.EnterCodeCallback = void 0;
        this.HoverCodeCallback = void 0;
        this.UnHoverCodeCallback = void 0;
        this.OnGameplaySuccessCallback = void 0;
        this.OnGetHelpTips = void 0
    }
    Init()
    {

        var t = ConfigManager_1.ConfigManager.GolemHackingConfig.GetPlayConfig(this.ConfigId);
        this.MaxTime = t.CountDown;
        this.MaxLength = t.CodeBufferSize;
        for (const h of t.TargetCodes)
        {

            var i = h.split(" ");
            this.TargetCode.push(i)
        }
        this.TryTimeMax = t.FailThreshold;
        var e = JSON.parse(t.CodeMatrix);
        if (e)
        {

            this.Size = e.MatrixSize;
            for (let t = 0; t < e.PresetCodes.length; t++)
            {

                var r = e.PresetCodes[t];
                s = {

                    Code: r.Code,
                    Index: t,
                    IsUsed: !1,
                    IsHovering: !1
                };
                if (r.IsCorrect && r.Order && 0 < r.Order)
                {

                    if (r.Order > this.OfficialAnswer.length)
                        for (let t = this.OfficialAnswer.length; t < r.Order; t++) this.OfficialAnswer.push(0);
                    this.OfficialAnswer[r.Order - 1] = t
                }
                this.InfoList.push(s)
            }
        }
    }
    Reset()
    {

        this.ResetCount++;
        this.IsRestart = !0;
        this.CurGridGroup = 0;
        this.IsCurRow = !0;
        for (const t of this.InfoList) t.IsUsed = !1;
        this.CurAnswerIndexList.length = 0;
        this.CurTime = 0;
        this.TryTimesAdd();
        this.ResetMatrixCallback && this.ResetMatrixCallback();
        this.ResetCodeCallback && this.ResetCodeCallback();
        this.CurTime = 0
    }
    TryTimesAdd()
    {

        this.AddTryTime() >= this.TryTimeMax && !this.HasBroadcastTryTime && (this.HasBroadcastTryTime = !0)
    }
    GetPadSize()
    {

        return this.Size
    }
    GetNeedTick()
    {

        return 0 < this.MaxTime
    }
    GetMaxTime()
    {

        return this.MaxTime
    }
    GetMaxLength()
    {

        return this.MaxLength
    }
    GetHelpTipsInfo()
    {

        return 0 === this.HelpTipsInfo.length && this.OnGetHelpTips && (this.HelpTipsInfo = this.OnGetHelpTips());
        this.HelpTipsInfo
    }
    GetGridInfoMatrix()
    {

        var i = [];
        for (let t = 0; t < this.Size; t++) i.push([]);
        for (let t = 0; t < this.InfoList.length; t++) i[t % this.Size].push(this.InfoList[t]);
        return i
    }
    OnClickedGrid(t)
    {

        this.IsCurRow = !this.IsCurRow;
        let i = 0;
        i = this.IsCurRow ? Math.floor(t / this.Size) : t % this.Size;
        0 === this.CurAnswerIndexList.length && this.GetNeedTick() && this.StartMatrixTickCallback && this.StartMatrixTickCallback();
        this.CurAnswerIndexList.push(t);
        var e = [];
        for (const s of this.CurAnswerIndexList)
        {

            var r = this.InfoList[s];
            e.push(r.Code)
        }
        return this.Dup(e), [this.CurGridGroup = i;
this.IsCurRow]
    }
    Dup(t)
    {

        t = this.xup(t);
        let i = 0;
        e = 0;
        for (const h of t) i += 1 === h.State ? 1 : 0, e += 2 === h.State ? 1 : 0;
        if (i === t.length ? (this.LogReport(1, !0); this.OnOneTurnEndBeforeAnim(!0)) : 0 < e && (this.FailCount++; this.OnOneTurnEndBeforeAnim(!1)); this.EnterCodeCallback)
        {

            var r = [];
            for (const o of this.CurAnswerIndexList)
            {

                var s = this.InfoList[o];
                r.push(s.Code)
            }
            this.EnterCodeCallback(r, t)
        }
        this.OnUnHoveredMatrixGrid()
    }
    OnOneTurnEndBeforeAnim(t)
    {

        this.CacheResult = t;
        this.StopMatrixTickCallback && this.StopMatrixTickCallback()
    }
    OnOneTurnEndAfterAnim()
    {

        this.OnOneTurnEnd(this.CacheResult)
    }
    OnOneTurnEnd(t)
    {

        t = {

            IsSuccess: t,
            CloseCallback: t ? this.OnGameplaySuccessCallback : () =>
            {

                this.Reset()
            }
        };
        UiManager_1.UiManager.OpenView("GolemHackingResultPop", t)
    }
    InitCodePanelInfo()
    {

        this.Dup([])
    }
    NeedHelpBtn()
    {

        return this.GetTryTime() >= this.TryTimeMax
    }
    GetTryTime()
    {

        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GolemCrack);
        i = t.Get(this.ConfigId);
        return void 0 === i ? (t.Set(this.ConfigId, 0), 0) : i
    }
    AddTryTime()
    {

        var t = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_GolemCrack);
        i = (t.Get(this.ConfigId) ?? 0) + 1;
        return t.Set(this.ConfigId, i), i
    }
    xup(t)
    {

        var i = [];
        for (const e of this.TargetCode) i.push(this.Bup(e, t));
        return i
    }
    Bup(e, r)
    {

        var i = {

            Code: [],
            State: 0
        };
        s = e.length;
        h = r.length;
        let o = -1;
        for (let t = 0; t < h; t++)
        {

            var n = r.slice(t, t + Math.min(s, h - t));
            a = e.slice(0, Math.min(n.length, s));
            let i = !0;
            for (let t = 0; t < n.length; t++)
                if (n[t] !== a[t])
                {

                    i = !1;
                    break
                } if (i)
            {

                o = t;
                break
            }
        }
        var l = this.GetMaxLength();
        (o = -1 === o ? h : o) + s <= h ? i.State = 1 : i.State = o + s <= l ? 0 : 2;
        for (let t = 0; t < Math.min(o, l - s); t++) i.Code.push(
        {

            Code: "",
            Correct: !1,
            BarState: i.State,
            AnimIndex: 0
        });
        for (const d of e)
        {

            var t = i.Code.length < h ? r[i.Code.length] : void 0;
            t = {

                Code: d,
                Correct: t === d && 2 !== i.State,
                BarState: i.State,
                AnimIndex: 0
            };
            i.Code.push(t)
        }
        return i
    }
    GetIndexPos(t)
    {

        return [this.IsCurRow ? t % this.Size : Math.floor(t / this.Size);
this.IsCurRow]
    }
    GetIndexDistance(t)
    {

        return Math.floor(t / this.Size) + t % this.Size
    }
    SetCanInteractive(t)
    {

        this.CanInteract = t
    }
    CheckCanInteractive()
    {

        var t = this.CanInteract && this.CurAnswerIndexList.length < this.MaxLength;
        return (this.MaxTime <= 0 || this.CurTime < this.MaxTime) && t
    }
    CheckMatrixBtnSelfInteractive(t)
    {

        return (this.IsCurRow ? Math.floor(t / this.Size) : t % this.Size) === this.CurGridGroup
    }
    CheckCodeBtnSelfInteractive(t)
    {

        return t === this.CurAnswerIndexList.length
    }
    AddCurrentTime(t)
    {

        t /= CommonDefine_1.MILLIONSECOND_PER_SECOND;
        this.CurTime = Math.min(this.MaxTime; this.CurTime + t);
        t = this.MaxTime - this.CurTime;
        return t <= 0 && this.OnOneTurnEnd(!1), [t;
this.MaxTime]
    }
    GetRealHoverIndex(t, i)
    {

        var e = this.IsCurRow ? Math.floor(t / this.Size) : t % this.Size;
        return t + (this.CurGridGroup - e) * (this.IsCurRow ? this.Size : 1)
    }
    OnHoveredMatrixGrid(t)
    {

        var i;
        this.HoverMatrixCallback && (t = this.GetRealHoverIndex(t, !1); t = this.InfoList[t], (i = this.CurAnswerIndexList.length) >= this.GetMaxLength() || this.HoverMatrixCallback(i, t.IsUsed ? "" : t.Code))
    }
    OnUnHoveredMatrixGrid()
    {

        this.UnHoverMatrixCallback && this.UnHoverMatrixCallback()
    }
    OnHoveredCodeGrid(t)
    {

        this.HoverCodeCallback && this.HoverCodeCallback(t)
    }
    OnUnHoveredCodeGrid()
    {

        this.UnHoverCodeCallback && this.UnHoverCodeCallback()
    }
    LogReport(t, i)
    {

        var e, r;
        ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.IsActivityOpen && ((e = new LogReportDefine_1.GolemHackingEndEvent).i_id = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.CacheLevelId; e.i_result = t; e.s_trace_id = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.ActivityOpenTime.toString(); t = TimeUtil_1.TimeUtil.GetServerTime() - ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.ActivityOpenTime; e.i_total_duration = t; r = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GolemHackingActivityLevelTime) ?? new Map, i ? !(i = r.get(e.i_id)) || t < i ? (e.i_pass_time = t, r.set(e.i_id, t), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GolemHackingActivityLevelTime, r)) : e.i_pass_time = i : e.i_pass_time = r.get(e.i_id) ?? 0; t = ActivityControllerHolder_1.ActivityControllerHolder.GolemHackingController.GetActivityData().GetLevelInfo(e.i_id).State === Protocol_1.Aki.Protocol.PIp.Proto_GolemCrackFinished; e.i_first_pass = t ? 0 : 1; e.i_recount = this.ResetCount; e.i_false_count = this.FailCount; e.i_count = this.CurAnswerIndexList.length; e.o_path = [...this.CurAnswerIndexList], ControllerHolder_1.ControllerHolder.LogReportController.LogReport(e))
    }
}
exports.GolemHackingGameProxy = GolemHackingGameProxy;
//# sourceMappingURL=GolemHackingGameProxy.js.map
