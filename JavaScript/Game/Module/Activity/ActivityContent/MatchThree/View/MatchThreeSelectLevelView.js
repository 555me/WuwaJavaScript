"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeSelectLevelView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
MultiTemplateScrollView_1 = require("../../../../Util/ScrollView/MultiTemplateScrollView");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
MatchThreeLevelItem_1 = require("./MatchThreeLevelItem");
class MatchThreeSelectLevelView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.SUl = void 0;
        this.AKS = !1;
        this.UKS = !1;
        this.BKS = !1;
        this.xKS = !1;
        this.kKS = 0;
        this.Scg = [];
        this.GKS = [];
        this.OKS = 0;
        this.xuM = !1;
        this.kuM = 0;
        this.qKS = t =>
        {
            var e, i;
            !this.IsDestroyOrDestroying && this.SUl && this.UKS ? void 0 !== (e = this.FKS()) && ((i = this.SUl.ScrollView).StopMovement(); i.SetScrollProgress(e)) : this.NKS()
        };
        this.n5S = t =>
        {
            this.wRv();
            this.xKS && !this.VKS() ? this.HKS() : this.xKS && this.jKS();
            this.$KS()
        };
        this.g3e = t =>
        {
            var e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
            e && t.has(e.Id) && ControllerHolder_1.ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
        };
        this.Vgt = () =>
        {
            this.CloseMe()
        };
        this.pcr = () =>
        {
            var t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
            t?.LocalConfig && ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(t.LocalConfig.HelpId)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIMultiTemplateScrollViewComponent], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.AKS = !0;
        this.OKS = 0;
        this.kKS = 0;
        this.xKS = !1;
        this.xuM = !1;
        this.kuM = 0;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        var t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        this.lqe.SetTitle(t?.GetTitle() ?? "");
        this.lqe.SetHelpBtnActive(!0);
        this.lqe.SetCloseCallBack(this.Vgt);
        this.lqe.SetHelpCallBack(this.pcr);
        this.SUl = new MultiTemplateScrollView_1.MultiTemplateScrollView(this.GetMultiTemplateScrollViewComponent(1));
        this.GetItem(2)?.SetUIActive(!1);
        this.GetItem(3)?.SetUIActive(!1);
        this.wRv();
        this.VKS();
        this.$KS(), await Promise.resolve()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose; this.g3e), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.n5S)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose; this.g3e), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.n5S)
    }
    OnBeforeShow()
    {
        this.WKS();
        this.NKS();
        this.xuM = !0, MatchThreeLevelItem_1.MatchThreeLevelItem.SetEntrancePending(!0);
        this.AKS || this.wRv();
        this.VKS();
        this.UKS = !0;
        this.KKS();
        this.$KS();
        this.AKS && this.XKS(t =>
        {
            t.ResetEntranceAnim(), t.PlayStartSequence()
        });
        this.GuM(!1)
    }
    OnAfterPlayStartSequence()
    {
        this.AKS && !this.IsDestroyOrDestroying && (this.AKS = !1)
    }
    OnAfterShow()
    {
        this.xKS = !0;
        this.UKS && this.YKS();
        this.GuM(!0)
    }
    OnBeforeHide()
    {
        this.OuM();
        this.xKS = !1;
        this.UKS = !1;
        this.WKS();
        this.NKS()
    }
    KKS()
    {
        this.SUl && !this.BKS && (this.BKS = !0; this.SUl.ScrollView.OnLateUpdate.Bind(this.qKS))
    }
    NKS()
    {
        this.BKS && this.SUl && this.SUl.ScrollView.OnLateUpdate.Unbind();
        this.BKS = !1
    }
    YKS()
    {
        this.UKS = !1;
        this.NKS();
        this.VKS();
        this.$KS();
        this.jKS()
    }
    WKS()
    {
        this.kKS++
    }
    HKS()
    {
        const t = ++this.kKS;
        TimerSystem_1.GameplayTimerSystem.Next(() =>
        {
            t !== this.kKS || this.IsDestroyOrDestroying || (this.VKS() && this.jKS(); this.$KS())
        })
    }
    $KS()
    {
        this.GetItem(0)?.SetAsLastHierarchy()
    }
    OuM()
    {
        this.xuM = !1, MatchThreeLevelItem_1.MatchThreeLevelItem.SetEntrancePending(!1);
        this.kuM++
    }
    GuM(t = !1)
    {
        const e = ++this.kuM;
        let i = 0;
        const s = t ? MatchThreeSelectLevelView.quM : MatchThreeSelectLevelView.FuM;
        h = () =>
        {
            e === this.kuM && !this.IsDestroyOrDestroying && this.xuM && (i++; this.QKS(), i < s ? TimerSystem_1.GameplayTimerSystem.Next(h) : t && this.OuM())
        };
        TimerSystem_1.GameplayTimerSystem.Next(h)
    }
    QKS()
    {
        this.XKS(t =>
        {
            t.PlayStartSequence()
        })
    }
    XKS(e)
    {
        if (this.SUl)
            for (let t = 0; t < this.Scg.length; t++)
            {
                var i = this.SUl.GetProxyByGridIndex(t);
                i instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && e(i)
            }
    }
    jKS()
    {
        if (Info_1.Info.IsInGamepad() && this.SUl)
        {
            let e = this.OKS;
            (e < 0 || e >= this.Scg.length) && (e = 0);
            this.SUl.ScrollView.TryScrollToGridIndex(e, !0), TimerSystem_1.GameplayTimerSystem.Next(() =>
            {
                var t;
                !this.IsDestroyOrDestroying && this.SUl && (t = this.SUl.GetProxyByGridIndex(e)) instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t.GetGridItem(), !0)
            })
        }
    }
    wRv()
    {
        if (this.SUl)
        {
            this.GKS = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetAllLevelSelectData() ?? [];
            this.Scg.length = 0;
            for (const i of this.GKS)
            {
                var t = new MatchThreeLevelItem_1.MatchThreeLevelItemTemplateData;
                t.Data = i;
                this.Scg.push(t)
            }
            this.OKS = this.zKS();
            var e = new MultiTemplateScrollView_1.MultiTemplateScrollViewRefreshContext(this.Scg);
            e.ScrollToGridIndex = this.OKS;
            e.PlayGridAnim = !1;
            this.SUl.RefreshByData(e)
        }
    }
    zKS()
    {
        var t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        return t && 0 !== this.GKS.length ? t.GetAutoFocusChapterIndex(this.GKS) : 0
    }
    VKS()
    {
        var t, e;
        return !(this.IsDestroyOrDestroying || !this.SUl || 0 === this.Scg.length || void 0 === (t = this.FKS()) || ((e = this.SUl.ScrollView).StopMovement(); e.SetScrollProgress(t), e.StopMovement(); e.SetCanScroll(!0); e.SetRayCastTargetForScrollView(!0), 0))
    }
    FKS()
    {
        if (this.SUl && 0 !== this.Scg.length)
        {
            var e = this.SUl.ScrollView;
            if (e.GetHorizontal())
            {
                var i = e.ContentUIItem;
                s = e.ContentParentUIItem;
                h = e.GetViewport()?.GetUIItem();
                if (i?.IsValid() && s?.IsValid())
                {
                    i = i.GetWidth();
                    h = (h?.IsValid() ? h : s).GetWidth();
                    if (!(i <= 1 || h <= 1))
                    {
                        s = i - h;
                        if (s <= 1) return 1;
                        let t = this.OKS;
                        (t < 0 || t >= this.Scg.length) && (t = 0);
                        i = MatchThreeSelectLevelView.JKS(e, t);
                        return i ? (e = i[0] + .5 * i[1] - .5 * h; e = Math.max(0, Math.min(e, Math.max(0, s - MatchThreeSelectLevelView.ZKS))), Math.max(0, Math.min(1 - e / s, 1))) : void 0
                    }
                }
            }
        }
    }
    static JKS(t, e)
    {
        var i = this.eQS(t, e);
        t = this.tQS(t, e);
        return (e <= 0 || 1 < i) && 1 < t ? [i, t] : void 0
    }
    static eQS(e, i)
    {
        var t = e.GetGridItem(i);
        if (t?.IsValid())
        {
            t = t.GetAnchorOffsetX();
            if (.1 < Math.abs(t) || 0 === i) return t
        }
        let s = 0;
        for (let t = 0; t < i; t++) s += e.GetLineWidthWhenHorizontal(t);
        return s
    }
    static tQS(t, e)
    {
        var i = t.GetGridItem(e);
        return i?.IsValid() && 1 < i.GetWidth() ? i.GetWidth() : 1 < (i = t.GetLineWidthWhenHorizontal(e)) ? i : 0
    }
}(exports.MatchThreeSelectLevelView = MatchThreeSelectLevelView).ZKS = 2;
MatchThreeSelectLevelView.FuM = 5;
MatchThreeSelectLevelView.quM = 3;
//# sourceMappingURL=MatchThreeSelectLevelView.js.map
