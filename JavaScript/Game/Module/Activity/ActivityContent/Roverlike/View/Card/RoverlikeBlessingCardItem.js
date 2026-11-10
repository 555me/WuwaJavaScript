"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeBlessingCardItem = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
RoverlikeBlessingRepresentativeItem_1 = require("./RoverlikeBlessingRepresentativeItem");
RoverlikeMultiUseGridProxyAbstract_1 = require("./RoverlikeMultiUseGridProxyAbstract");
class RoverlikeBlessingCardItem extends RoverlikeMultiUseGridProxyAbstract_1.RoverlikeMultiUseGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.aWt = void 0;
        this.oNv = void 0;
        this.nNv = void 0;
        this.DSS = !1;
        this.USS = () =>
        {
            this.DSS || (this.sNv(); this.DSS = !0)
        };
        this.sNv = () =>
        {
            var e, i;
            t = this.GetScrollViewWithScrollbar(18);
            s = this.GetText(1);
            t && s ? (e = (0, puerts_1.$ref)(3); i = (0, puerts_1.$ref)(3); t.GetOutOfBottomBoundsType(s, e, i, 0); t = (0, puerts_1.$unref)(e); this.GetItem(19).SetUIActive(1 === t); this.GetItem(20).SetUIActive(2 === t)) : (this.GetItem(19).SetUIActive(!1); this.GetItem(20).SetUIActive(!1))
        };
        this.jCv = e =>
        {
            1 === e && this.$8i && this.aWt?.(this.$8i)
        }
    }
    BindOnItemSelect(e)
    {
        this.aWt = e
    }
    GetGuideUiItem()
    {
        return this.GetExtendToggle(6)?.GetRootComponent() ?? void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UITexture], [3, UE.UISprite], [4, UE.UIText], [5, UE.UIText], [6, UE.UIExtendToggle], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIScrollViewWithScrollbarComponent], [19, UE.UIItem], [20, UE.UIItem]];
        this.BtnBindInfo = [[6;
this.jCv]]
    }
    OnStart()
    {
        this.oNv = new RoverlikeBlessingRepresentativeItem_1.RoverlikeBlessingRepresentativeItem;
        this.oNv.CreateThenShowByActor(this.GetItem(7).GetOwner());
        this.nNv = new RoverlikeBlessingRepresentativeItem_1.RoverlikeBlessingRepresentativeItem;
        this.nNv.CreateThenShowByActor(this.GetItem(9).GetOwner());
        this.GetScrollViewWithScrollbar(18)?.OnScrollValueChange.Bind(this.sNv);
        this.GetScrollViewWithScrollbar(18)?.OnLateUpdate.Bind(this.USS);
        var e = {
            UiText: this.GetText(1),
            ViewType: 0,
            ReportType: 13
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    OnBeforeDestroy()
    {
        this.GetScrollViewWithScrollbar(18)?.OnScrollValueChange.Unbind()
    }
    Refresh(e, i, t)
    {
        this.$8i = e;
        this.DSS = !1;
        var s;
        r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e.BlessId);
        r && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), r.Name); this.SetSpriteByPath(r.Icon; this.GetSprite(3), !1); this.RefreshDescMode(), (s = !StringUtils_1.StringUtils.IsEmpty(r.AdditionText)) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), r.AdditionText, ...r.AdditionParams); this.GetItem(16).SetUIActive(s); this.BGt(r.Quality); s = !!(e.ShowRecommend ?? !0) && r.IsRecommend; this.GetItem(17).SetUIActive(s); this.GetItem(10).SetUIActive(e.IsUp ?? !1); this.oNv?.Refresh(r.BlessRoleId); this.aNv(e); this.GetExtendToggle(6).SetToggleState(i ? 1 : 0, !1); s = e.AllowToggleInteract ?? !0; this.GetExtendToggle(6).SetSelfInteractive(s); this.GetScrollViewWithScrollbar(18)?.RootUIComp.SetBubbleUpToParent(s); this.sNv())
    }
    RefreshDescMode()
    {
        var e;
        this.$8i && (e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(this.$8i.BlessId)) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Desc, ...e.Params)
    }
    OnSelected(e)
    {
        this.GetExtendToggle(6).SetToggleState(1, e)
    }
    OnDeselected(e)
    {
        this.GetExtendToggle(6).SetToggleState(0, e)
    }
    BGt(e)
    {
        var i = ConfigManager_1.ConfigManager.RoverlikeConfig.GetQualityConfig(e);
        i && (this.GetTexture(0).SetColor(UE.Color.FromHex(i.BlessCardTop)); this.GetTexture(2).SetColor(UE.Color.FromHex(i.BlessCardTheme)));
        this.GetItem(11).SetUIActive(e <= 3);
        this.GetItem(12).SetUIActive(4 === e);
        this.GetItem(13).SetUIActive(5 === e);
        this.GetItem(14).SetUIActive(6 === e);
        this.GetItem(15).SetUIActive(6 === e)
    }
    aNv(e)
    {
        let i = !1;
        e.CheckSameSlot && (e = ModelManager_1.ModelManager.RoverlikeModel.InstanceData?.GetSameSlotIdBless(e.BlessId)) && (e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetBlessConfig(e.ConfigId)) && (this.nNv?.Refresh(e.BlessRoleId); i = !0);
        this.GetItem(8).SetUIActive(i)
    }
}
exports.RoverlikeBlessingCardItem = RoverlikeBlessingCardItem;
//# sourceMappingURL=RoverlikeBlessingCardItem.js.map
