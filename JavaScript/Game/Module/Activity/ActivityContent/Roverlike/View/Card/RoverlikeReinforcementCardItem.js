"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeReinforcementCardItem = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
RoverlikeMultiUseGridProxyAbstract_1 = require("./RoverlikeMultiUseGridProxyAbstract");
class RoverlikeReinforcementCardItem extends RoverlikeMultiUseGridProxyAbstract_1.RoverlikeMultiUseGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.aWt = void 0;
        this.DSS = !1;
        this.USS = () =>
        {
            this.DSS || (this.sNv(); this.DSS = !0)
        };
        this.sNv = () =>
        {
            var t, i;
            e = this.GetScrollViewWithScrollbar(6);
            r = this.GetText(2);
            e && r ? (t = (0, puerts_1.$ref)(3); i = (0, puerts_1.$ref)(3); e.GetOutOfBottomBoundsType(r, t, i, 0); e = (0, puerts_1.$unref)(t); this.GetItem(7).SetUIActive(1 === e); this.GetItem(8).SetUIActive(2 === e)) : (this.GetItem(7).SetUIActive(!1); this.GetItem(8).SetUIActive(!1))
        };
        this.jCv = t =>
        {
            1 === t && this.$8i && this.aWt?.(this.$8i)
        }
    }
    BindOnItemSelect(t)
    {
        this.aWt = t
    }
    GetGuideUiItem()
    {
        return this.GetExtendToggle(0)?.GetRootComponent() ?? void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIText], [3, UE.UISprite], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIScrollViewWithScrollbarComponent], [7, UE.UIItem], [8, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.jCv]]
    }
    OnStart()
    {
        this.GetScrollViewWithScrollbar(6)?.OnScrollValueChange.Bind(this.sNv);
        this.GetScrollViewWithScrollbar(6)?.OnLateUpdate.Bind(this.USS);
        var t = {
            UiText: this.GetText(2),
            ViewType: 0,
            ReportType: 13
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(t)
    }
    OnBeforeCreate()
    {
        this.GetScrollViewWithScrollbar(6)?.OnScrollValueChange.Unbind()
    }
    Refresh(t, i, e)
    {
        this.$8i = t;
        this.DSS = !1;
        var r;
        s = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoleEnhanceConfig(t.ConfigId);
        s && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.Name); this.SetSpriteByPath(s.Icon; this.GetSprite(3), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), s.Desc, ...s.DescParams), (r = !StringUtils_1.StringUtils.IsEmpty(s.AdditionText)) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), s.AdditionText, ...s.AdditionParams); this.GetText(4).SetUIActive(r); this.GetItem(5).SetUIActive(s.IsRecommend); this.GetExtendToggle(0).SetToggleState(i ? 1 : 0, !1); this.GetExtendToggle(0).SetSelfInteractive(t.AllowToggleInteract ?? !0); this.sNv())
    }
    OnSelected(t)
    {
        this.GetExtendToggle(0).SetToggleState(1, !1)
    }
    OnDeselected(t)
    {
        this.GetExtendToggle(0).SetToggleState(0, !1)
    }
}
exports.RoverlikeReinforcementCardItem = RoverlikeReinforcementCardItem;
//# sourceMappingURL=RoverlikeReinforcementCardItem.js.map
