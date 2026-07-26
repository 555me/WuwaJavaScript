"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PlotChildView = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../Core/Common/Log");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class PlotChildView extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.LevelSequencePlayer = void 0;
        this.L0e = [];
        this.FiniteSpineEndCallback = void 0;
        this.nlm = new Map;
        this.slm = new Map;
        this.PlaySpineAnimation = (t; i = !0; s = !1; r = 0) =>
        {
            var e = (0, puerts_1.$ref)(void 0);
            if (!StringUtils_1.StringUtils.IsEmpty(t))
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "Ui预览图:播放Spine动画", ["spineName", t], ["isLoop", i], ["freeze", s]);
                this.RootItem?.GetAllAttachUIChildren(e);
                var o = (0, puerts_1.$unref)(e);
                for (let e = 0; e < o.Num(); e++)
                {
                    var n = o.Get(e);
                    n.IsA(UE.UISpineRenderable.StaticClass()) && ((n = (n.GetOwner()?.GetComponentByClass(UE.SpineSkeletonAnimationComponent.StaticClass())).SetAnimation(0, t, i))?.SetMixDuration(r), !n?.isValidAnimation() || i || (s && (n.SetTimeScale(0); this.nlm.set(n, n.getAnimationDuration())), (this.slm.has(t) ? this.slm : this.slm.set(t, new Set)).get(t).add(n), s) || n.AnimationComplete.Add(this.alm))
                }
            }
        };
        this.alm = t =>
        {
            if (t && (t.AnimationComplete.Clear(), !this.nlm.has(t)))
            {
                let e = void 0;
                for (var [i, s] of this.slm) s.delete(t) && 0 === s.size && (e = i);
                e && (this.slm.delete(e); this.FiniteSpineEndCallback?.(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FiniteSpineEnd, e))
            }
        };
        this.CloseSpineAnimation = (t; i = 0) =>
        {
            var e = (0, puerts_1.$ref)(void 0);
            if (!StringUtils_1.StringUtils.IsEmpty(t))
            {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "Ui预览图:关闭Spine动画", ["spineName", t]);
                this.apv(t);
                this.RootItem?.GetAllAttachUIChildren(e);
                var s = (0, puerts_1.$unref)(e);
                for (let e = 0; e < s.Num(); e++)
                {
                    var r = s.Get(e);
                    r.IsA(UE.UISpineRenderable.StaticClass()) && (r = r.GetOwner()?.GetComponentByClass(UE.SpineSkeletonAnimationComponent.StaticClass())).HasAnimation(t) && r.SetEmptyAnimation(0, i)
                }
            }
        }
    }
    OnBeforeShow()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlayPlotSpine; this.PlaySpineAnimation)
    }
    OnAfterHide()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlayPlotSpine; this.PlaySpineAnimation)
    }
    OnBeforeDestroy()
    {
        this.L0e.length = 0;
        this.slm.clear();
        this.nlm.clear();
        this.LevelSequencePlayer?.Clear()
    }
    async PreOpenAsync(e, t)
    {
        t ? await this.CreateByResourceIdAsync(t, e, !1) : Log_1.Log.CheckInfo() && Log_1.Log.Info("Plot", 46, "Ui预览图:预加载Ui预览图，但Ui预制体名称为空", ["uiName", t])
    }
    async OpenAsync(e, t, i; s = !0; r = !1)
    {
        if (t)
        {
            if (e?.IsValid())
            {
                r ? (this.SetUiParent(e), await this.ShowAsync()) : await this.CreateThenShowByResourceIdAsync(t, e, !1);
                var r = (0, puerts_1.$ref)(void 0);
                o = (this.RootItem?.GetAllAttachUIChildren(r), (0, puerts_1.$unref)(r));
                for (let e = 0; e < o.Num(); e++)
                {
                    var n = o.Get(e);
                    n.IsA(UE.UINiagara.StaticClass()) && this.L0e.push(n)
                }
                this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
                this.LevelSequencePlayer?.PlayLevelSequenceByName("Start", !1);
                this.LevelSequencePlayer?.PlayLevelSequenceByName("Loop", !1);
                this.PlaySpineAnimation(i, s)
            }
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 46, "Ui预览图:打开Ui预览图，但Ui预制体名称为空", ["uiName", t])
    }
    async OpenAsyncInArray(e, t, i; s = !1)
    {
        if (t)
        {
            s ? await this.ShowAsync() : await this.CreateThenShowByResourceIdAsync(t, e, !1), await this.CreateThenShowByResourceIdAsync(t, e, !1);
            this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
            this.LevelSequencePlayer?.PlayLevelSequenceByName("Start", !1);
            this.LevelSequencePlayer?.PlayLevelSequenceByName("Loop", !1);
            for (let e = 0; e < i.Num(); e++) this.PlaySpineAnimation(i.Get(e).Name; i.Get(e).NeedLoop)
        }
        else Log_1.Log.CheckError() && Log_1.Log.Error("Plot", 46, "Ui预览图:打开Ui预览图，但Ui预制体名称为空", ["uiName", t])
    }
    async PlayUiLevelSequence(e)
    {
        var t = new CustomPromise_1.CustomPromise;
        return this.LevelSequencePlayer?.StopCurrentSequence(!1, !0);
        this.LevelSequencePlayer?.PlaySequencePurely(e, !1, !1, t), t.Promise
    }
    async CloseAsync()
    {
        await this.LevelSequencePlayer?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise), await this.HideAsync(), await this.DestroyAsync()
    }
    apv(e)
    {
        var t = this.slm.get(e);
        t && 0 !== t.size && (t.forEach(e =>
        {
            e.AnimationComplete.Clear();
            e.SetTimeScale(1);
            this.nlm.delete(e)
        }); this.slm.delete(e))
    }
    UpdateFrozenSpine(e)
    {
        for (var [t, i] of this.nlm) t.isValidAnimation() && (i = i * e, t?.SetTrackTime(i), t?.SetMixTime(i))
    }
    UpdateFrozenSpineByName(e, t)
    {
        e = this.slm.get(e);
        if (e)
            for (const s of e)
            {
                var i = this.nlm.get(s);
                void 0 !== i && s.isValidAnimation() && (i = i * t; s.SetTrackTime(i); s.SetMixTime(i))
            }
    }
    ManualUpdateNiagara(e, t)
    {
        for (const i of e)
            for (const s of this.L0e) s.SetNiagaraVarFloat(i, t)
    }
    RestoreFreezeSpine(e; t = !1)
    {
        var i = this.slm.get(e);
        if (i)
        {
            var s = new Set;
            for (const r of i) this.nlm.delete(r), r.isValidAnimation() ? (r.SetLoop(t); r.SetTimeScale(1)) : s.add(r);
            for (const o of s) i.delete(o);
            0 === i.size && (this.slm.delete(e); this.FiniteSpineEndCallback?.(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FiniteSpineEnd, e))
        }
        else this.FiniteSpineEndCallback?.(e), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.FiniteSpineEnd, e)
    }
    SetUiParent(e)
    {
        this.ParentUiItem !== e && (this.ParentUiItem = e; this.GetOriginalItem().SetUIParent(e))
    }
}
exports.PlotChildView = PlotChildView;
//# sourceMappingURL=PlotChildView.js.map
