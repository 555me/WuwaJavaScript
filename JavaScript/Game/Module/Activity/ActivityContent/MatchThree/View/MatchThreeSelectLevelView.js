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
        this.OTM = void 0;
        this.vzf = void 0;
        this.tIM = void 0;
        this.iIM = -1;
        this.NTM = 0;
        this.cRM = !1;
        this.Scg = [];
        this.nIM = () =>
        {
            0 < this.NTM ? this.NTM-- : (this.SUl?.OnLateUpdate.Unbind(); this.IsShowOrShowing && this.lIM(this.iIM))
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
    OnBeforeShow()
    {
        var t = this.wRv();
        this.dRM();
        this.mRM(t)
    }
    OnBeforeHide()
    {
        this.cRM = !1;
        this.gRM(!0);
        this.NTM = 0;
        this.iIM = -1;
        this.SUl?.OnLateUpdate.Unbind()
    }
    OnTick()
    {
        !this.cRM || this.vzf?.IsValid() && this.vzf.IsPlaying() || this.OTM?.GetProxyByDisplayIndex(this.iIM) instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (this.fRM() || (this.cRM = !1; this.gRM(!0); this._IM(this.iIM)))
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
    _IM(t)
    {
        Info_1.Info.IsInGamepad() && this.OTM && (t < 0 || (t = this.OTM.GetProxyByDisplayIndex(t)) instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (t = t.GetNavigationItem())?.IsValid() && ControllerHolder_1.ControllerHolder.UiNavigationNewController.SetNavigationFocusForView(t, !0, !0, !0))
    }
    gRM(e)
    {
        if (this.OTM)
        {
            var i = this.OTM.GetDisplayGridNum();
            for (let t = 0; t < i; t++)
            {
                var s = this.OTM.GetProxyByDisplayIndex(t);
                s instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && (s = s.GetNavigationItem())?.IsValid() && s.SetUIActive(e)
            }
        }
    }
    fRM()
    {
        if (this.OTM)
        {
            var e = this.OTM.GetDisplayGridNum();
            for (let t = 0; t < e; t++)
            {
                var i = this.OTM.GetProxyByDisplayIndex(t);
                if (i instanceof MatchThreeLevelItem_1.MatchThreeLevelItem && i.IsStartAnimationPlaying()) return !0
            }
        }
        return !1
    }
    dRM()
    {
        this.OTM && this.vzf?.IsValid() && (Info_1.Info.IsInGamepad() && (this.gRM(!1); this.cRM = !0); this.vzf.Play("Start"; this.OTM.GetDisplayGridNum(), !1))
    }
    mRM(t)
    {
        this.NTM = 0;
        this.iIM = -1;
        this.SUl?.OnLateUpdate.Unbind(), !this.SUl || t < 0 || (this.iIM = t; this.NTM = 1; this.SUl.OnLateUpdate.Bind(this.nIM))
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
