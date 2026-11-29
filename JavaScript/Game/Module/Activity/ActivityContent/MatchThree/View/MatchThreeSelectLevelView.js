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
        this.ShE = void 0;
        this.vzf = void 0;
        this.BoE = void 0;
        this.xoE = -1;
        this.IhE = 0;
        this.muE = !1;
        this.Scg = [];
        this.OoE = () =>
        {
            0 < this.IhE ? this.IhE-- : (this.SUl?.OnLateUpdate.Unbind(); this.IsShowOrShowing && this.VoE(this.xoE))
        };
        this.joE = t =>
        {
            this.BoE = t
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
        this.BoE = void 0;
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        var t;
        e = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData();
        e = (this.lqe.SetTitle(e?.GetTitle() ?? ""); this.lqe.SetHelpBtnActive(!0); this.lqe.SetCloseCallBack(this.Vgt); this.lqe.SetHelpCallBack(this.pcr); this.SUl = this.GetScrollViewWithScrollbar(1); this.SUl.Content);
        e?.IsValid() && (t = new Map([[MatchThreeLevelItem_1.MatchThreeLevelItem.TemplateNormal;
this.GetItem(2)], [MatchThreeLevelItem_1.MatchThreeLevelItem.TemplateEndless;
this.GetItem(3)]]); this.ShE = new MultiTemplateComponent_1.MultiTemplateComponent(e.GetUIItem(), t); this.vzf = this.ShE.GetUiAnimController()), await Promise.resolve()
    }
    OnBeforeShow()
    {
        var t = this.wRv();
        this.guE();
        this.fuE(t)
    }
    OnBeforeHide()
    {
        this.muE = !1;
        this.CuE(!0);
        this.IhE = 0;
        this.xoE = -1;
        this.SUl?.OnLateUpdate.Unbind()
    }
    OnTick()
    {
        !this.muE || this.vzf?.IsValid() && this.vzf.IsPlaying() || this.ShE?.GetProxyByDisplayIndex(this.xoE) instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (this.puE() || (this.muE = !1; this.CuE(!0); this.HoE(this.xoE)))
    }
    VoE(i)
    {
        if (this.SUl && this.ShE && !(i < 0))
        {
            i = this.ShE.GetItemByDisplayIndex(i);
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
    HoE(t)
    {
        Info_1.Info.IsInGamepad() && this.ShE && (t < 0 || (t = this.ShE.GetProxyByDisplayIndex(t)) instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (t = t.GetNavigationItem())?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0, !0, !0))
    }
    CuE(e)
    {
        if (this.ShE)
        {
            var i = this.ShE.GetDisplayGridNum();
            for (let t = 0; t < i; t++)
            {
                var s = this.ShE.GetProxyByDisplayIndex(t);
                s instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (s = s.GetNavigationItem())?.IsValid() && s.SetUIActive(e)
            }
        }
    }
    puE()
    {
        if (this.ShE)
        {
            var e = this.ShE.GetDisplayGridNum();
            for (let t = 0; t < e; t++)
            {
                var i = this.ShE.GetProxyByDisplayIndex(t);
                if (i instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && i.IsStartAnimationPlaying()) return !0
            }
        }
        return !1
    }
    guE()
    {
        this.ShE && this.vzf?.IsValid() && (Info_1.Info.IsInGamepad() && (this.CuE(!1); this.muE = !0); this.vzf.Play("Start"; this.ShE.GetDisplayGridNum(), !1))
    }
    fuE(t)
    {
        this.IhE = 0;
        this.xoE = -1;
        this.SUl?.OnLateUpdate.Unbind(), !this.SUl || t < 0 || (this.xoE = t; this.IhE = 1; this.SUl.OnLateUpdate.Bind(this.OoE))
    }
    wRv()
    {
        if (!this.ShE) return -1;
        var t = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetAllLevelSelectData() ?? [];
        e = this.$oE(t);
        this.Scg.length = 0;
        for (const s of t)
        {
            var i = new MatchThreeLevelItem_1.MatchThreeLevelItemTemplateData;
            i.Data = s;
            i.OnSelected = this.joE;
            this.Scg.push(i)
        }
        return this.ShE.RefreshByData(this.Scg), e
    }
    $oE(t)
    {
        if (0 === t.length) return this.BoE = void 0, -1;
        const e = this.BoE?.Chapter;
        let i = void 0 === e ? -1 : t.findIndex(t => t.Chapter === e);
        var s;
        return i < 0 && (s = ActivityControllerHolder_1.ActivityControllerHolder.ActivityMatchThreeController?.GetMatchThreeData(); i = s?.GetAutoFocusChapterIndex(t) ?? 0);
        this.BoE = t[i], i
    }
}
exports.MatchThreeSelectLevelView = MatchThreeSelectLevelView;
//# sourceMappingURL=MatchThreeSelectLevelView.js.map
