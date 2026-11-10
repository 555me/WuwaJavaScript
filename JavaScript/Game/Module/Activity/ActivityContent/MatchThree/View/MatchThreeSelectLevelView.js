"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeSelectLevelView = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase");
PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem");
MultiTemplateComponent_1 = require("../../../../Util/ScrollView/MultiTemplateComponent");
ActivityControllerHolder_1 = require("../../../ActivityControllerHolder");
MatchThreeLevelItem_1 = require("./MatchThreeLevelItem");
class MatchThreeSelectLevelView extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.lqe = void 0;
        this.SUl = void 0;
        this.E6M = void 0;
        this.vzf = void 0;
        this.X8M = void 0;
        this.Y8M = -1;
        this.R6M = 0;
        this.j9M = !1;
        this.Scg = [];
        this.Z8M = () =>
        {
            0 < this.R6M ? this.R6M-- : (this.SUl?.OnLateUpdate.Unbind(); this.IsShowOrShowing && this.rVM(this.Y8M))
        };
        this.nVM = t =>
        {
            this.X8M = t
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
        this.X8M = void 0;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        var t;
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        e = (this.lqe.SetTitle(e?.GetTitle() ?? ""); this.lqe.SetHelpBtnActive(!0); this.lqe.SetCloseCallBack(this.Vgt); this.lqe.SetHelpCallBack(this.pcr); this.SUl = this.GetScrollViewWithScrollbar(1); this.SUl.Content);
        e?.IsValid() && (t = new Map([[MatchThreeLevelItem_1.MatchThreeLevelItem.TemplateNormal;
this.GetItem(2)], [MatchThreeLevelItem_1.MatchThreeLevelItem.TemplateEndless;
this.GetItem(3)]]); this.E6M = new MultiTemplateComponent_1.MultiTemplateComponent(e.GetUIItem(), t); this.vzf = this.E6M.GetUiAnimController()), await Promise.resolve()
    }
    OnBeforeShow()
    {
        var t = this.wRv();
        this.$9M();
        this.W9M(t)
    }
    OnBeforeHide()
    {
        this.j9M = !1;
        this.K9M(!0);
        this.R6M = 0;
        this.Y8M = -1;
        this.SUl?.OnLateUpdate.Unbind()
    }
    OnTick()
    {
        !this.j9M || this.vzf?.IsValid() && this.vzf.IsPlaying() || this.E6M?.GetProxyByDisplayIndex(this.Y8M) instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (this.Q9M() || (this.j9M = !1; this.K9M(!0); this.oVM(this.Y8M)))
    }
    rVM(i)
    {
        if (this.SUl && this.E6M && !(i < 0))
        {
            i = this.E6M.GetItemByDisplayIndex(i);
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
    oVM(t)
    {
        Info_1.Info.IsInGamepad() && this.E6M && (t < 0 || (t = this.E6M.GetProxyByDisplayIndex(t)) instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (t = t.GetNavigationItem())?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0, !0, !0))
    }
    K9M(e)
    {
        if (this.E6M)
        {
            var i = this.E6M.GetDisplayGridNum();
            for (let t = 0; t < i; t++)
            {
                var s = this.E6M.GetProxyByDisplayIndex(t);
                s instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (s = s.GetNavigationItem())?.IsValid() && s.SetUIActive(e)
            }
        }
    }
    Q9M()
    {
        if (this.E6M)
        {
            var e = this.E6M.GetDisplayGridNum();
            for (let t = 0; t < e; t++)
            {
                var i = this.E6M.GetProxyByDisplayIndex(t);
                if (i instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && i.IsStartAnimationPlaying()) return !0
            }
        }
        return !1
    }
    $9M()
    {
        this.E6M && this.vzf?.IsValid() && (Info_1.Info.IsInGamepad() && (this.K9M(!1); this.j9M = !0); this.vzf.Play("Start"; this.E6M.GetDisplayGridNum(), !1))
    }
    W9M(t)
    {
        this.R6M = 0;
        this.Y8M = -1;
        this.SUl?.OnLateUpdate.Unbind(), !this.SUl || t < 0 || (this.Y8M = t; this.R6M = 1; this.SUl.OnLateUpdate.Bind(this.Z8M))
    }
    wRv()
    {
        if (!this.E6M) return -1;
        var t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetAllLevelSelectData() ?? [];
        e = this.sVM(t);
        this.Scg.length = 0;
        for (const s of t)
        {
            var i = new MatchThreeLevelItem_1.MatchThreeLevelItemTemplateData;
            i.Data = s;
            i.OnSelected = this.nVM;
            this.Scg.push(i)
        }
        return this.E6M.RefreshByData(this.Scg), e
    }
    sVM(t)
    {
        if (0 === t.length) return this.X8M = void 0, -1;
        const e = this.X8M?.Chapter;
        let i = void 0 === e ? -1 : t.findIndex(t => t.Chapter === e);
        var s;
        return i < 0 && (s = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData(); i = s?.GetAutoFocusChapterIndex(t) ?? 0);
        this.X8M = t[i], i
    }
}
exports.MatchThreeSelectLevelView = MatchThreeSelectLevelView;
//# sourceMappingURL=MatchThreeSelectLevelView.js.map
