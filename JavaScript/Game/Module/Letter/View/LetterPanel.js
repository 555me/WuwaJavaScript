"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.LetterPanel = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
TimerSystem_1 = require("../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew");
LetterContentItem_1 = require("./LetterContentItem");
class LetterPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.VC0 = [];
        this.HC0 = new Set;
        this.jC0 = [];
        this.$C0 = new Set;
        this.WC0 = void 0;
        this.KC0 = void 0;
        this.QC0 = void 0;
        this.XC0 = void 0;
        this.YC0 = void 0;
        this.zC0 = !1;
        this.JC0 = void 0;
        this.ukv = void 0;
        this.ckv = !1;
        this.ZC0 = () => new LetterContentItem_1.LetterContentItem;
        this.QOe = () =>
        {
            var t;
            this.zC0 ? this.zC0 = !1 : this.QC0?.IsInProtectTime() ? this.ep0() : 0 < (this.KC0?.Options?.length ?? 0) ? (this.tp0(this.KC0); this.ep0()) : (t = this.RB0(this.KC0)) ? (this.QC0?.ForceComplete(); this.rp0(t)) : (this.QC0?.ForceComplete(); this.dkv(); this.ep0())
        };
        this.op0 = t =>
        {
            this.zC0 = !1
        };
        this.np0 = t =>
        {
            this.zC0 = !0
        };
        this.sp0 = t =>
        {}
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIScrollViewWithScrollbarComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIButtonComponent], [5, UE.UIItem], [6, UE.UIItem]];
        this.BtnBindInfo = [[4;
this.QOe]]
    }
    OnStart()
    {
        var t = this.GetScrollViewWithScrollbar(0);
        i = this.GetItem(1);
        t && i ? (this.WC0 = new GenericScrollViewNew_1.GenericScrollViewNew(t; this.ZC0; i.GetOwner(), !1); this.ap0(); this.ep0()) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 7, "[LetterPanel] 信件文本滚动区组件缺失")
    }
    OnBeforeDestroy()
    {
        this.hp0();
        this.lp0();
        this.HC0.clear();
        this.$C0.clear();
        this.jC0.length = 0;
        this.QC0 = void 0;
        this.KC0 = void 0
    }
    SetOnCurrentTalkChanged(t)
    {
        this.JC0 = t
    }
    SetOnLastShowTalkFinished(t)
    {
        this.ukv = t
    }
    SetNextButtonVisible(t)
    {
        this.GetButton(4)?.RootUIComp.SetUIActive(t)
    }
    Advance()
    {
        this.QOe()
    }
    Initialize(t)
    {
        this._p0(t.LetterStyle);
        this.VC0 = this.up0(t);
        this.jC0.length = 0;
        this.$C0.clear();
        this.KC0 = void 0;
        this.QC0 = void 0;
        this.ckv = !1;
        this.WC0?.RefreshByData(this.jC0), 0 < this.VC0.length ? this.rp0(this.VC0[0]) : this.tp0(void 0)
    }
    RevealTalkById(i)
    {
        var t = this.VC0.find(t => t.Id === i);
        return t ? (this.rp0(t), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[LetterPanel] JumpTalk目标不存在", ["TalkId", i]), !1)
    }
    ShowReadOnly(t, i)
    {
        this.lp0();
        this.GetItem(5)?.SetUIActive(!1);
        this.GetItem(6)?.SetUIActive(!1);
        this.GetButton(4)?.RootUIComp.SetUIActive(!1), void 0 !== i && this._p0(i);
        this.VC0 = t.slice();
        this.jC0.length = 0;
        this.$C0.clear();
        this.HC0.clear();
        for (const s of t) this.jC0.push(s);
        this.$C0.add(s.Id);
        this.KC0 = void 0;
        this.QC0 = void 0;
        this.WC0?.RefreshByData(this.jC0, () =>
        {
            this.jSv()
        })
    }
    jSv()
    {
        var t = this.WC0?.GetScrollItemList();
        if (t)
            for (const i of t) i.ForceComplete()
    }
    GetCurrentTalkItem()
    {
        return this.KC0
    }
    IsLastShowTalkCompleted()
    {
        return !!this.KC0 && !(0 < (this.KC0.Options?.length ?? 0) || !this.LB0(this.KC0) && this.RB0(this.KC0))
    }
    IsAllShowTalkExhausted()
    {
        return this.IsLastShowTalkCompleted()
    }
    SkipToFinish()
    {
        var t = 2 * this.VC0.length + 4;
        let i = 0;
        for (; i++ < t;)
        {
            var s = this.KC0;
            if (!s) break;
            if (this.QC0?.ForceComplete(); this.LB0(s)) break;
            var e = s.Options ?? [];
            if (0 < e.length)
            {
                e = e[0].Actions?.find(t => "JumpTalk" === t.Name);
                if (!e) break;
                e = e.Params;
                if (this.RevealTalkById(e.TalkId)) continue;
                break
            }
            e = this.RB0(s);
            if (!e) break;
            this.rp0(e)
        }
        this.QC0?.ForceComplete()
    }
    _p0(t)
    {
        this.GetItem(2)?.SetUIActive(0 === t);
        this.GetItem(3)?.SetUIActive(1 === t)
    }
    up0(t)
    {
        t = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(t.FlowListName, t.FlowId, t.StateId);
        if (this.HC0.clear(), !t) return [];
        let i = void 0;
        for (const s of t) "ShowTalk" === s.Name && (i = s.Params);
        if (!i) return [];
        t = i.TalkItems ?? [];
        for (const e of t) this.HC0.add(e.Id);
        return t
    }
    rp0(t)
    {
        this.WC0 && (this.KC0 = t; this.QC0 = void 0; this.tp0(t); this.ep0(); this.$C0.has(t.Id) ? this.cp0(t.Id) : (this.jC0.push(t); this.$C0.add(t.Id); this.WC0.RefreshByData(this.jC0, () =>
        {
            this.cp0(t.Id)
        })))
    }
    cp0(t)
    {
        this.WC0 && this.KC0?.Id === t && (this.QC0 = this.WC0.GetScrollItemByKey(t); this.mkv(); this.ep0(); t = this.WC0.GetItemByKey(t)) && this.WC0.LateScrollTo(t)
    }
    mkv()
    {
        if (!this.ckv && this.IsLastShowTalkCompleted())
        {
            const t = this.QC0;
            t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] Panel.BindLastFinishedIfNeeded 末句注册", ["TalkId";
this.KC0?.Id]); t.SetOnFinished(() =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] Panel SetOnFinished callback fired", ["AlreadyFired";
this.ckv], ["ContentItemMatch";
this.QC0 === t]);
                this.ckv || this.QC0 === t && (this.ckv = !0; this.ukv?.())
            }))
        }
    }
    dkv()
    {
        this.ckv || this.IsLastShowTalkCompleted() && this.QC0?.IsFinished() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] Panel.TryFireLastFinished 末句兜底触发"); this.ckv = !0; this.ukv?.())
    }
    tp0(t)
    {
        this.JC0?.(t)
    }
    ap0()
    {
        var t = (this.GetButton(4)?.RootUIComp)?.GetOwner();
        this.YC0 = t?.GetComponentByClass(UE.UIDraggableComponent.StaticClass());
        this.YC0 && (this.YC0.OnPointerBeginDragCallBack.Bind(this.op0); this.YC0.OnPointerDragCallBack.Bind(this.np0); this.YC0.OnPointerEndDragCallBack.Bind(this.sp0))
    }
    hp0()
    {
        this.YC0 && (this.YC0.OnPointerBeginDragCallBack.Unbind(); this.YC0.OnPointerDragCallBack.Unbind(); this.YC0.OnPointerEndDragCallBack.Unbind(); this.YC0 = void 0)
    }
    ep0()
    {
        var t;
        this.lp0(), 0 < (this.KC0?.Options?.length ?? 0) || this.IsLastShowTalkCompleted() ? (this.GetItem(6)?.SetUIActive(!1); this.GetItem(5)?.SetUIActive(!1)) : (t = this.QC0?.IsInProtectTime() ?? !1; this.GetItem(6)?.SetUIActive(!t); this.GetItem(5)?.SetUIActive(t), t && 0 < (t = this.QC0?.GetProtectRemainingMs() ?? 0) && (t = Math.min(TimerSystem_1.MAX_TIME, Math.max(TimerSystem_1.MIN_TIME, t)); this.XC0 = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.XC0 = void 0;
            this.ep0()
        }, t)))
    }
    lp0()
    {
        this.XC0 && (TimerSystem_1.GameplayTimerSystem.Remove(this.XC0); this.XC0 = void 0)
    }
    ip0(i)
    {
        var t;
        return i ? (t = this.VC0.findIndex(t => t.Id === i.Id)) < 0 || t >= this.VC0.length - 1 ? void 0 : this.VC0[t + 1] : this.VC0[0]
    }
    RB0(t)
    {
        if (t && !this.LB0(t))
        {
            var i = t.Actions?.find(t => "JumpTalk" === t.Name);
            if (i)
            {
                const s = i.Params;
                i = this.VC0.find(t => t.Id === s.TalkId);
                return i ? i : void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[LetterPanel] JumpTalk目标不存在", ["TalkId", s.TalkId]))
            }
            return this.ip0(t)
        }
    }
    LB0(t)
    {
        return t?.Actions?.some(t => "FinishTalk" === t.Name) ?? !1
    }
}
exports.LetterPanel = LetterPanel;
//# sourceMappingURL=LetterPanel.js.map
