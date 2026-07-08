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
        this.BC0 = [];
        this.kC0 = new Set;
        this.qC0 = [];
        this.GC0 = new Set;
        this.OC0 = void 0;
        this.FC0 = void 0;
        this.NC0 = void 0;
        this.VC0 = void 0;
        this.HC0 = void 0;
        this.jC0 = !1;
        this.$C0 = void 0;
        this.gIv = void 0;
        this.fIv = !1;
        this.WC0 = () => new LetterContentItem_1.LetterContentItem;
        this.QOe = () =>
        {
            var t;
            this.jC0 ? this.jC0 = !1 : this.NC0?.IsInProtectTime() ? this.KC0() : 0 < (this.FC0?.Options?.length ?? 0) ? (this.QC0(this.FC0); this.KC0()) : (t = this.$x0(this.FC0)) ? (this.NC0?.ForceComplete(); this.YC0(t)) : (this.NC0?.ForceComplete(); this.CIv(); this.KC0())
        };
        this.zC0 = t =>
        {
            this.jC0 = !1
        };
        this.JC0 = t =>
        {
            this.jC0 = !0
        };
        this.ZC0 = t =>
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
        t && i ? (this.OC0 = new GenericScrollViewNew_1.GenericScrollViewNew(t; this.WC0; i.GetOwner(), !1); this.ep0(); this.KC0()) : Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 7, "[LetterPanel] 信件文本滚动区组件缺失")
    }
    OnBeforeDestroy()
    {
        this.tp0();
        this.ip0();
        this.kC0.clear();
        this.GC0.clear();
        this.qC0.length = 0;
        this.NC0 = void 0;
        this.FC0 = void 0
    }
    SetOnCurrentTalkChanged(t)
    {
        this.$C0 = t
    }
    SetOnLastShowTalkFinished(t)
    {
        this.gIv = t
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
        this.rp0(t.LetterStyle);
        this.BC0 = this.op0(t);
        this.qC0.length = 0;
        this.GC0.clear();
        this.FC0 = void 0;
        this.NC0 = void 0;
        this.fIv = !1;
        this.OC0?.RefreshByData(this.qC0), 0 < this.BC0.length ? this.YC0(this.BC0[0]) : this.QC0(void 0)
    }
    RevealTalkById(i)
    {
        var t = this.BC0.find(t => t.Id === i);
        return t ? (this.YC0(t), !0) : (Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[LetterPanel] JumpTalk目标不存在", ["TalkId", i]), !1)
    }
    ShowReadOnly(t, i)
    {
        this.ip0();
        this.GetItem(5)?.SetUIActive(!1);
        this.GetItem(6)?.SetUIActive(!1);
        this.GetButton(4)?.RootUIComp.SetUIActive(!1), void 0 !== i && this.rp0(i);
        this.BC0 = t.slice();
        this.qC0.length = 0;
        this.GC0.clear();
        this.kC0.clear();
        for (const s of t) this.qC0.push(s);
        this.GC0.add(s.Id);
        this.FC0 = void 0;
        this.NC0 = void 0;
        this.OC0?.RefreshByData(this.qC0, () =>
        {
            this.Vmv()
        })
    }
    Vmv()
    {
        var t = this.OC0?.GetScrollItemList();
        if (t)
            for (const i of t) i.ForceComplete()
    }
    GetCurrentTalkItem()
    {
        return this.FC0
    }
    IsLastShowTalkCompleted()
    {
        return !!this.FC0 && !(0 < (this.FC0.Options?.length ?? 0) || !this.Wx0(this.FC0) && this.$x0(this.FC0))
    }
    IsAllShowTalkExhausted()
    {
        return this.IsLastShowTalkCompleted()
    }
    SkipToFinish()
    {
        var t = 2 * this.BC0.length + 4;
        let i = 0;
        for (; i++ < t;)
        {
            var s = this.FC0;
            if (!s) break;
            if (this.NC0?.ForceComplete(); this.Wx0(s)) break;
            var e = s.Options ?? [];
            if (0 < e.length)
            {
                e = e[0].Actions?.find(t => "JumpTalk" === t.Name);
                if (!e) break;
                e = e.Params;
                if (this.RevealTalkById(e.TalkId)) continue;
                break
            }
            e = this.$x0(s);
            if (!e) break;
            this.YC0(e)
        }
        this.NC0?.ForceComplete()
    }
    rp0(t)
    {
        this.GetItem(2)?.SetUIActive(0 === t);
        this.GetItem(3)?.SetUIActive(1 === t)
    }
    op0(t)
    {
        t = ConfigManager_1.ConfigManager.FlowConfig.GetFlowStateActions(t.FlowListName, t.FlowId, t.StateId);
        if (this.kC0.clear(), !t) return [];
        let i = void 0;
        for (const s of t) "ShowTalk" === s.Name && (i = s.Params);
        if (!i) return [];
        t = i.TalkItems ?? [];
        for (const e of t) this.kC0.add(e.Id);
        return t
    }
    YC0(t)
    {
        this.OC0 && (this.FC0 = t; this.NC0 = void 0; this.QC0(t); this.KC0(); this.GC0.has(t.Id) ? this.np0(t.Id) : (this.qC0.push(t); this.GC0.add(t.Id); this.OC0.RefreshByData(this.qC0, () =>
        {
            this.np0(t.Id)
        })))
    }
    np0(t)
    {
        this.OC0 && this.FC0?.Id === t && (this.NC0 = this.OC0.GetScrollItemByKey(t); this.pIv(); this.KC0(); t = this.OC0.GetItemByKey(t)) && this.OC0.LateScrollTo(t)
    }
    pIv()
    {
        if (!this.fIv && this.IsLastShowTalkCompleted())
        {
            const t = this.NC0;
            t && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] Panel.BindLastFinishedIfNeeded 末句注册", ["TalkId";
this.FC0?.Id]); t.SetOnFinished(() =>
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] Panel SetOnFinished callback fired", ["AlreadyFired";
this.fIv], ["ContentItemMatch";
this.NC0 === t]);
                this.fIv || this.NC0 === t && (this.fIv = !0; this.gIv?.())
            }))
        }
    }
    CIv()
    {
        this.fIv || this.IsLastShowTalkCompleted() && this.NC0?.IsFinished() && (Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 7, "[WL-Finish] Panel.TryFireLastFinished 末句兜底触发"); this.fIv = !0; this.gIv?.())
    }
    QC0(t)
    {
        this.$C0?.(t)
    }
    ep0()
    {
        var t = (this.GetButton(4)?.RootUIComp)?.GetOwner();
        this.HC0 = t?.GetComponentByClass(UE.UIDraggableComponent.StaticClass());
        this.HC0 && (this.HC0.OnPointerBeginDragCallBack.Bind(this.zC0); this.HC0.OnPointerDragCallBack.Bind(this.JC0); this.HC0.OnPointerEndDragCallBack.Bind(this.ZC0))
    }
    tp0()
    {
        this.HC0 && (this.HC0.OnPointerBeginDragCallBack.Unbind(); this.HC0.OnPointerDragCallBack.Unbind(); this.HC0.OnPointerEndDragCallBack.Unbind(); this.HC0 = void 0)
    }
    KC0()
    {
        var t;
        this.ip0(), 0 < (this.FC0?.Options?.length ?? 0) || this.IsLastShowTalkCompleted() ? (this.GetItem(6)?.SetUIActive(!1); this.GetItem(5)?.SetUIActive(!1)) : (t = this.NC0?.IsInProtectTime() ?? !1; this.GetItem(6)?.SetUIActive(!t); this.GetItem(5)?.SetUIActive(t), t && 0 < (t = this.NC0?.GetProtectRemainingMs() ?? 0) && (t = Math.min(TimerSystem_1.MAX_TIME, Math.max(TimerSystem_1.MIN_TIME, t)); this.VC0 = TimerSystem_1.GameplayTimerSystem.Delay(() =>
        {
            this.VC0 = void 0;
            this.KC0()
        }, t)))
    }
    ip0()
    {
        this.VC0 && (TimerSystem_1.GameplayTimerSystem.Remove(this.VC0); this.VC0 = void 0)
    }
    XC0(i)
    {
        var t;
        return i ? (t = this.BC0.findIndex(t => t.Id === i.Id)) < 0 || t >= this.BC0.length - 1 ? void 0 : this.BC0[t + 1] : this.BC0[0]
    }
    $x0(t)
    {
        if (t && !this.Wx0(t))
        {
            var i = t.Actions?.find(t => "JumpTalk" === t.Name);
            if (i)
            {
                const s = i.Params;
                i = this.BC0.find(t => t.Id === s.TalkId);
                return i ? i : void(Log_1.Log.CheckWarn() && Log_1.Log.Warn("Plot", 7, "[LetterPanel] JumpTalk目标不存在", ["TalkId", s.TalkId]))
            }
            return this.XC0(t)
        }
    }
    Wx0(t)
    {
        return t?.Actions?.some(t => "FinishTalk" === t.Name) ?? !1
    }
}
exports.LetterPanel = LetterPanel;
//# sourceMappingURL=LetterPanel.js.map
