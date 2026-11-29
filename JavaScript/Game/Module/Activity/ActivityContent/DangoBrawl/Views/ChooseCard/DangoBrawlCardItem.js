"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlCardRefreshBtn = exports.DangoBrawlCardItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
TermExplanationDefine_1 = require("../../../../../TermExplanation/TermExplanationDefine");
GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlRecommendUtil_1 = require("../../Util/DangoBrawlRecommendUtil");
class DangoBrawlCardItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Data = void 0;
        this.Xy = 0;
        this.uFe = void 0;
        this.ClickCardCallBack = void 0;
        this.ClickCardHyperlinkCallBack = void 0;
        this.Y_M = void 0;
        this.$pt = void 0;
        this.z_M = e =>
        {
            var i;
            e = Number.parseInt(e, 10);
            return !Number.isNaN(e) && void 0 !== this.Data && (void 0 === (i = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetShopEvtConfigById(this.Data.CardId)) || (i = i.Term2ItemId.get(e) ?? 0) <= 0 || (e = this.GetText(3); this.ClickCardHyperlinkCallBack?.(i, e)), !0)
        };
        this.FcC = () =>
        {
            (this.Data?.RemainRefreshCount ?? 0) <= 0 || ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RequestEventRefresh(this.Xy)
        };
        this.ZW1 = e =>
        {
            this.ClickCardCallBack?.(this.Xy)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem], [5, UE.UITexture], [6, UE.UIItem], [7, UE.UITexture]];
        this.BtnBindInfo = [[0;
this.ZW1]]
    }
    async OnBeforeStartAsync()
    {
        this.Y_M = new DangoBrawlCardRefreshBtn, await this.Y_M.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())
    }
    OnStart()
    {
        this.GetExtendToggle(0).CanExecuteChange.Bind(() => this.A5e());
        this.Lio()
    }
    OnBeforeDestroy()
    {
        this.J_M();
        this.jyr()
    }
    Lio()
    {
        this.jyr();
        var e = this.GetRootItem();
        void 0 !== e && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(e))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    Refresh(i, e, t)
    {
        this.Data = i;
        this.Xy = t;
        t = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetShopEvtConfigById(i.CardId);
        if (void 0 !== t)
        {
            this.Z_M(t.HyperLinkType);
            this.SetTextureByPath(t.Icon; this.GetTexture(1));
            this.SetTextureByPath(t.QualityBg; this.GetTexture(5));
            this.SetTextureByPath(t.QualityCircle; this.GetTexture(7)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Desc);
            this.Y_M?.RefreshRemain(i.RemainRefreshCount);
            this.Y_M?.SetRefreshCallback(this.FcC);
            var r = 0 < i.RemainRefreshCount;
            this.Y_M?.SetInteractive(r);
            let e = "";
            switch (t.Quality)
            {
                case DangoBrawlDefine_1.EDangoBrawlItemQuality.Purple:
                    e = DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackChooseStartA;
                    break;
                case DangoBrawlDefine_1.EDangoBrawlItemQuality.Orange:
                    e = DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackChooseStartB
            }
            e && this.$pt?.PlaySequencePurely(e);
            r = ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.MyActivityData?.GetRoleId() ?? 0;
            this.GetItem(6)?.SetUIActive(DangoBrawlRecommendUtil_1.DangoBrawlRecommendUtil.IsEvtRecommended(i.CardId, r))
        }
    }
    Z_M(e)
    {
        var i = this.GetText(3);
        void 0 !== i && (this.J_M(); e === DangoBrawlDefine_1.EDangoBrawlShopEvtHyperLinkType.ItemTips ? (i.OnHyperLinkClickCallBack.Bind(this.z_M); i.SetRichText(!0); i.SetEnableHyperLinksHighlight(!0); i.bFilterHyperLinks = !1; i.HyperLinksHoverColor = UE.Color.FromHex(TermExplanationDefine_1.DEFAULT_HYPERLINK_HOVER_COLOR_HEX)) : ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(i))
    }
    J_M()
    {
        var e = this.GetText(3);
        void 0 !== e && (ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(e), e.OnHyperLinkClickCallBack.Unbind())
    }
    PlayChooseSeq()
    {
        this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackChooseChooseB)
    }
    SetToggleState(e; i = !0)
    {
        this.Oqe(e, i)
    }
    Oqe(e; i = !1)
    {
        e = e ? 1 : 0;
        this.GetExtendToggle(0).SetToggleState(e, i)
    }
    BindCanToggleExecuteChange(e)
    {
        this.uFe = e
    }
    A5e()
    {
        return this.uFe?.(this.Xy) ?? !0
    }
}
exports.DangoBrawlCardItem = DangoBrawlCardItem;
class DangoBrawlCardRefreshBtn extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this._jc = void 0;
        this.FcC = () =>
        {
            this._jc?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.FcC]]
    }
    SetRefreshCallback(e)
    {
        this._jc = e
    }
    RefreshRemain(e)
    {
        var i = e <= 0;
        this.GetButton(0)?.SetSelfInteractive(!i);
        this.GetItem(2)?.SetUIActive(!i);
        this.GetText(1).SetText(e.toString())
    }
    SetInteractive(e)
    {
        this.GetButton(0).SetSelfInteractive(e)
    }
}
exports.DangoBrawlCardRefreshBtn = DangoBrawlCardRefreshBtn;
//# sourceMappingURL=DangoBrawlCardItem.js.map
