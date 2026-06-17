"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TuningStandModel = void 0;
const AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    Time_1 = require("../../../Core/Common/Time"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    IAction_1 = require("../../../UniverseEditor/Interface/IAction"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    TuningStandBubbleProxy_1 = require("./Bubble/TuningStandBubbleProxy"),
    TuningStandDefine_1 = require("./TuningStandDefine");
class TuningStandModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.Config = void 0, this.GridData = [], this.CurIndex = void 0, this
            .CurNodeIndex = 0, this.IsPressing = !1, this.BubbleProxy = void 0, this.PrevResetTime = 0, this
            .ResetTimes = 0, this.EventList = [], this.CurAkTime = 0
    }
    LoadData(t) {
        this.Config = t, this.ResetTimes = 0, this.InitGridData(), this.InitTalkBubble(), Log_1.Log
        .CheckInfo() && Log_1.Log.Info("LevelPlay", 77, "调律台资源开始加载")
    }
    GetIsPressing() {
        return this.IsPressing
    }
    GetCurIndex() {
        return this.CurIndex
    }
    GetGridList() {
        return this.GridData
    }
    CheckOpValidState(t, i) {
        var e, s, n, r = t.GetCurGridState();
        return 0 === r.State ? 1 : i.GridType === IAction_1.ETuningStandGridType.Empty ? 4 : (e = i
            .GetCurGridState(), s = t.GridLoc, n = i.GridLoc, r.State === e.State ? 2 : 1 < Math.abs(s[0] -
                n[0]) + Math.abs(s[1] - n[1]) ? 4 : 1 === i.GridMainType || 3 === i.GridMainType && !this
            .CheckEndValid(t, i) || t.GridValue > i.GridValue ? 1 : 0 === e.State ? 0 : 3)
    }
    CheckEndValid(t, i) {
        t = t.GetCurGridState();
        return i.GridType === IAction_1.ETuningStandGridType.End1 ? 1 === t.State : 2 === t.State
    }
    InitGridData() {
        this.GridData.length = 0, this.CurIndex = void 0, this.CurNodeIndex = 0, this.CreateEventList();
        for (let t = 0; t < this.Config.BoardConfig.Grids.length; t++) {
            var i = new TuningStandDefine_1.TuningGridData;
            i.Index = t, i.GridType = this.Config.BoardConfig.Grids[t], i.GridType === IAction_1
                .ETuningStandGridType.Start1 ? i.StaticState.State = 1 : i.GridType === IAction_1
                .ETuningStandGridType.Start2 && (i.StaticState.State = 2), i.GridValue = TuningStandDefine_1
                .gridValueMap.get(i.GridType), i.GridMainType = TuningStandDefine_1.gridMainTypeMap.get(i
                    .GridType), this.GridData.push(i)
        }
    }
    ResetGrid() {
        Time_1.Time.Now - TuningStandDefine_1.RESET_COOL_DOWN < this.PrevResetTime || (this.TryStartBubbleFlow(
                IAction_1.ETuningStandBubbleTriggerType.Reset), this.PrevResetTime = Time_1.Time.Now, this
            .ResetTimes++, this.ResetTimes === TuningStandDefine_1.RESET_TIMES_THREDHOLD && this
            .ProcessTooLong(), this.InitGridData())
    }
    UnloadData() {
        this.Config = void 0, this.ResetTimes = 0, this.PrevResetTime = 0, this.DestroyBubble(), this.GridData
            .length = 0, this.CurIndex = void 0, this.CurNodeIndex = 0, this.EventList.length = 0
    }
    InitData(t) {
        this.IsPressing = t, this.CurIndex = void 0
    }
    OnPress(t) {
        3 !== t.GridMainType && 0 !== t.StaticState.State && (EventSystem_1.EventSystem.Emit(EventDefine_1
                .EEventName.TuningStandOnLinkMiss, !1), this.InitData(!0), t = t.Index, this.CurIndex = t,
            this.TryStartBubbleFlow(IAction_1.ETuningStandBubbleTriggerType.StartLink), this
            .ClearAllNextPathStatic(t) ? this.PlayAkEvent(!1) : this.PlayStartEvent())
    }
    OnRelease(t) {
        var i, e = this.Config.VisualType === IAction_1.ETuningStandVisualType.Tuning,
            s = this.CurIndex;
        this.InitData(!1), this.SaveDynamicGrid(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .TuningStandUpdate), this.CheckAllClear() ? (EventSystem_1.EventSystem.Emit(EventDefine_1
            .EEventName.TuningStandSuccess), this.z4u()) : void 0 !== s && (i = this.CheckEndCount(), 3 ===
            this.GridData[s].GridMainType) && e && (i[0] === i[1] && (EventSystem_1.EventSystem.Emit(
                    EventDefine_1.EEventName.TuningStandOnLinkMiss, !0), AudioSystem_1.AudioSystem
                .PostEvent("play_ui_tiaolvtai_attention2")), 1 === i[0] && 1 !== i[1] ? this
            .TryStartBubbleFlow(IAction_1.ETuningStandBubbleTriggerType.LinkUp) : i[0] === i[1] && this
            .TryStartBubbleFlow(IAction_1.ETuningStandBubbleTriggerType.LinkMiss))
    }
    OnHover(t) {
        if (!this.IsPressing) return 0;
        var i = this.GridData[this.CurIndex],
            e = this.CheckOpValidState(i, t);
        if (4 === e) return 0;
        if (1 === e) return AudioSystem_1.AudioSystem.PostEvent("play_ui_tiaolvtai_attention3"), 2;
        if (3 === e) this.ClearAllNextPathDynamic(t.Index);
        else if (2 === e) return this.CurIndex !== t.Index && this.PlayAkEvent(!1), this
            .ClearAllNextPathDynamic(t.Index) || (i.GetCurGridState()
                .Next = void 0), this.CurIndex = t.Index, 1;
        return t.IsStatic = !1, i.GetCurGridState()
            .Next = t.Index, t.DynamicState.State = i.GetCurGridState()
            .State, t.DynamicState.Prev = this.CurIndex, t.DynamicState.Next = void 0, this.CurIndex = t.Index,
            this.PlayAkEvent(!0), 1
    }
    ClearAllNextPathStatic(t) {
        t = this.GridData[t];
        if (void 0 === t.StaticState.Next) return !1;
        t.IsStatic = !0;
        let i = t.StaticState.Next;
        for (t.StaticState.Next = void 0; void 0 !== i;) {
            var e = this.GridData[i];
            i = e.StaticState.Next, e.IsStatic = !0, e.StaticState.State = 0, e.DynamicState.Next = void 0, e
                .DynamicState.Prev = void 0, e.StaticState.Next = void 0, e.StaticState.Prev = void 0
        }
        return EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TuningStandUpdate), !0
    }
    ClearAllNextPathDynamic(t) {
        let i = !1;
        var t = this.GridData[t],
            t = (t.IsStatic && (t.IsStatic = !1, t.DynamicState.State = t.StaticState.State, t.DynamicState
                .Prev = t.StaticState.Prev, t.DynamicState.Next = t.StaticState.Next), t.GetCurGridState()),
            e = t.State;
        let s = t.Next;
        t.Next = void 0;
        for (var n = []; void 0 !== s;) {
            var r, o = this.GridData[s];
            if (s = o.GetCurGridState()
                .Next, o.GetCurGridState()
                .State !== e) return !1;
            o.StaticState.State !== e && 0 !== o.StaticState.State && (r = o.StaticState.Prev, (r = this
                    .GridData[r])
                .GetCurGridState()
                .State === r.StaticState.State) ? (i = !0, n.push(o.Index)) : (o.IsStatic = !1, o
                .DynamicState.State = 0, o.DynamicState.Next = void 0, o.DynamicState.Prev = void 0)
        }
        return i && -1 !== (t = this.CheckRecoverLead(n)) && this.RecoverGrid(t), EventSystem_1.EventSystem
            .Emit(EventDefine_1.EEventName.TuningStandUpdate), i
    }
    SaveDynamicGrid() {
        for (const i of this.GridData) i.IsStatic || (i.IsStatic = !0, i.StaticState.State = i.DynamicState
            .State, i.StaticState.Next = i.DynamicState.Next, i.StaticState.Prev = i.DynamicState.Prev, i
            .DynamicState.State = 0, i.DynamicState.Next = void 0, i.DynamicState.Prev = void 0);
        for (const e of this.GridData) {
            var t = e.StaticState.Next;
            void 0 !== t && this.GridData[t].StaticState.State !== e.StaticState.State && (e.StaticState.Next =
                void 0)
        }
    }
    CheckAllClear() {
        for (const t of this.GridData)
            if (0 !== t.GridMainType && 0 === t.StaticState.State) return !1;
        return !0
    }
    CheckEndCount() {
        var t = [0, 0];
        for (const i of this.GridData) 3 === i.GridMainType && (t[1]++, 0 !== i.StaticState.State) && t[0]++;
        return t
    }
    CheckRecoverLead(t) {
        var i = t.length;
        if (1 === i) return t[0];
        var e = new Map;
        for (const n of t) e.set(n, 0);
        for (const r of t)
            if (-1 !== e.get(r)) {
                let t = r;
                for (; void 0 !== t;) {
                    if (e.has(t)) {
                        var s = e.get(t);
                        if (t === r) e.set(r, 1);
                        else {
                            if (0 !== s) {
                                e.set(r, s + 1);
                                break
                            }
                            e.set(t, -1), e.set(r, e.get(r) + 1)
                        }
                    }
                    s = this.GridData[t];
                    t = s.StaticState.Next
                }
            } for (const o of e)
            if (o[1] === i) return o[0];
        return Log_1.Log.CheckError() && Log_1.Log.Error("LevelPlay", 77, "Check Recover Leading Error", [
            "RecoverList", t
        ]), -1
    }
    RecoverGrid(t) {
        let i = t;
        for (var e = this.GridData[t].StaticState.State; void 0 !== i;) {
            var s = this.GridData[i];
            if (t !== i && 0 !== s.GetCurGridState()
                .State && s.GetCurGridState()
                .State !== e) return;
            i = s.StaticState.Next, s.IsStatic = !0, s.DynamicState.Next = void 0, s.DynamicState.Prev = void 0
        }
    }
    z4u() {
        var t = [];
        for (const i of this.GridData) 1 === i.GridMainType && t.push(i.Index);
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TuningStandSuccessShowStart, t)
    }
    CreateEventList() {
        this.EventList.length = 0;
        for (const i of this.Config.NoteSequence?.split(",") ?? []) {
            var t = ConfigManager_1.ConfigManager.TuningStandConfig?.GetEvent(i);
            t && this.EventList.push(t)
        }
    }
    PlayStartEvent() {
        this.CurAkTime + TuningStandDefine_1.AK_COOL_DOWN > Time_1.Time.Now || (this.CurNodeIndex >= this
            .EventList.length && (this.CurNodeIndex = 0), AudioSystem_1.AudioSystem.PostEvent(this
                .EventList[this.CurNodeIndex]), this.CurAkTime = Time_1.Time.Now)
    }
    PlayAkEvent(t) {
        0 === this.EventList.length || this.CurAkTime + TuningStandDefine_1.AK_COOL_DOWN > Time_1.Time.Now || (
            t ? (this.CurNodeIndex++, this.CurNodeIndex >= this.EventList.length && (this.CurNodeIndex =
            0)) : (this.CurNodeIndex--, this.CurNodeIndex < 0 && (this.CurNodeIndex = this.EventList
                .length - 1)), AudioSystem_1.AudioSystem.PostEvent(this.EventList[this.CurNodeIndex]), this
            .CurAkTime = Time_1.Time.Now)
    }
    InitTalkBubble() {
        this.Config.VisualType !== IAction_1.ETuningStandVisualType.Challenge && this.Config.BubbleConfig ? this
            .BubbleProxy = new TuningStandBubbleProxy_1.TuningStandBubbleProxy(this.Config.BubbleConfig) : this
            .BubbleProxy = void 0
    }
    TryStartBubbleFlow(t) {
        return !!this.BubbleProxy && this.BubbleProxy.TryStartBubbleFlow(t)
    }
    ProcessTooLong() {
        this.TryStartBubbleFlow(IAction_1.ETuningStandBubbleTriggerType.TooLong)
    }
    DestroyBubble() {
        this.BubbleProxy?.Destroy(), this.BubbleProxy = void 0
    }
}
exports.TuningStandModel = TuningStandModel;
//# sourceMappingURL=TuningStandModel.js.map
