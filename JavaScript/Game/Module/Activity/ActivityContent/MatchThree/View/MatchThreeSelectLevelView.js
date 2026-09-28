"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeSelectLevelView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
MultiTemplateComponent_1 = require("../../../../Util/ScrollView/MultiTemplateComponent");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
MatchThreeLevelItem_1 = require("./MatchThreeLevelItem");
LEVEL_NAVIGATION_GROUP = "Group1";
class MatchThreeSelectLevelView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.SUl = void 0;
        this.OTM = void 0;
        this.vzf = void 0;
        this.tIM = void 0;
        this.iIM = -1;
        this.qTM = !1;
        this.FTM = !1;
        this.NTM = 0;
        this.oIM = !1;
        this.Scg = [];
        this.nIM = t =>
        {
            this.qTM && (0 < this.NTM ? this.NTM-- : (this.qTM = !1; this.SUl?.OnLateUpdate.Unbind(); this.IsShowOrShowing && this.OTM && (this.lIM(this.iIM); this.FTM && (this.FTM = !1; this.vzf?.Play("Start"; this.OTM.GetDisplayGridNum(), !1)), Info_1.Info.IsInGamepad()) && (this.vzf?.IsValid() && this.vzf.IsPlaying() ? (this.oIM = !0; this.vzf.OnFinish.Bind(this.sIM)) : this.aIM())))
        };
        this.sIM = () =>
        {
            this.oIM && (this.hIM(); this.aIM())
        };
        this.n5S = t =>
        {
            var e;
            this.IsShowOrShowing && (e = this.wRv(); this.VTM(e); this.$KS())
        };
        this.uIM = t =>
        {
            this.tIM = t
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
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIScrollViewWithScrollbarComponent], [2, UE.UIItem], [3, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.tIM = void 0;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        var t;
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        e = (this.lqe.SetTitle(e?.GetTitle() ?? ""); this.lqe.SetHelpBtnActive(!0); this.lqe.SetCloseCallBack(this.Vgt); this.lqe.SetHelpCallBack(this.pcr); this.SUl = this.GetScrollViewWithScrollbar(1); this.SUl.Content);
        e?.IsValid() && (t = new Map([[MatchThreeLevelItem_1.MatchThreeLevelItem.TemplateNormal;
this.GetItem(2)], [MatchThreeLevelItem_1.MatchThreeLevelItem.TemplateEndless;
this.GetItem(3)]]); this.OTM = new MultiTemplateComponent_1.MultiTemplateComponent(e.GetUIItem(), t); this.vzf = this.OTM.GetUiAnimController()), await Promise.resolve()
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.n5S)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnMatchThreeChallengeStateUpdate; this.n5S)
    }
    OnBeforeShow()
    {
        var t = this.wRv();
        this.VTM(t, !0);
        this.$KS()
    }
    OnBeforeHide()
    {
        this.hIM();
        this.qTM = !1;
        this.FTM = !1;
        this.NTM = 0;
        this.iIM = -1;
        this.SUl?.OnLateUpdate.Unbind()
    }
    $KS()
    {
        this.GetItem(0)?.SetAsLastHierarchy()
    }
    lIM(i)
    {
        if (this.SUl && this.OTM && !(i < 0))
        {
            i = this.OTM.GetItemByDisplayIndex(i);
            if (i?.IsValid())
            {
                var s = this.SUl.GetContent()?.GetUIItem();
                h = this.SUl.GetViewport()?.GetUIItem();
                if (s?.IsValid() && h?.IsValid())
                {
                    let t = .5 * h.GetWidth() - (i.GetAnchorOffsetX() + .5 * i.GetWidth());
                    e = h.GetWidth() - s.GetWidth();
                    0 < e && (e = 0), t < e ? t = e : 0 < t && (t = 0);
                    s.SetAnchorOffsetX(t)
                }
            }
        }
    }
    VTM(t; e = !1)
    {
        this.hIM();
        this.qTM = !1;
        this.FTM = !1;
        this.NTM = 0;
        this.iIM = -1;
        this.SUl?.OnLateUpdate.Unbind(), !this.SUl || t < 0 || (this.iIM = t; this.FTM = e; this.NTM = 1; this.qTM = !0; this.SUl.OnLateUpdate.Bind(this.nIM))
    }
    aIM()
    {
        var t;
        this.IsShowOrShowing && Info_1.Info.IsInGamepad() && this.OTM && (t = this.OTM.GetProxyByDisplayIndex(this.iIM)) instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (t = t.GetRootItem())?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForViewByRootItem(t, LEVEL_NAVIGATION_GROUP, !0)
    }
    hIM()
    {
        this.oIM && (this.vzf?.IsValid() && this.vzf.OnFinish.Unbind(); this.oIM = !1)
    }
    wRv()
    {
        if (!this.OTM) return -1;
        var t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetAllLevelSelectData() ?? [];
        e = this.cIM(t);
        this.Scg.length = 0;
        for (const s of t)
        {
            var i = new MatchThreeLevelItem_1.MatchThreeLevelItemTemplateData;
            i.Data = s;
            i.OnSelected = this.uIM;
            this.Scg.push(i)
        }
        return this.OTM.RefreshByData(this.Scg), e
    }
    cIM(t)
    {
        if (0 === t.length) return this.tIM = void 0, -1;
        const e = this.tIM?.Chapter;
        let i = void 0 === e ? -1 : t.findIndex(t => t.Chapter === e);
        var s;
        return i < 0 && (s = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData(); i = s?.GetAutoFocusChapterIndex(t) ?? 0);
        this.tIM = t[i], i
    }
}
exports.MatchThreeSelectLevelView = MatchThreeSelectLevelView;
//# sourceMappingURL=MatchThreeSelectLevelView.js.map
