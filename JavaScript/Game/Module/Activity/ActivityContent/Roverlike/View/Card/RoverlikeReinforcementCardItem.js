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
        this.QAv = () =>
        {
            var e, t;
            i = this.GetScrollViewWithScrollbar(6);
            r = this.GetText(2);
            i && r && (e = (0, puerts_1.$ref)(3); t = (0, puerts_1.$ref)(3); i.GetOutOfBottomBoundsType(r, e, t, 0); i = (0, puerts_1.$unref)(e); this.GetItem(7).SetUIActive(1 === i); this.GetItem(8).SetUIActive(2 === i))
        };
        this.Qcv = e =>
        {
            1 === e && this.$8i && this.aWt?.(this.$8i)
        }
    }
    BindOnItemSelect(e)
    {
        this.aWt = e
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UIText], [3, UE.UISprite], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIScrollViewWithScrollbarComponent], [7, UE.UIItem], [8, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Qcv]]
    }
    OnStart()
    {
        this.GetScrollViewWithScrollbar(6)?.OnScrollValueChange.Bind(this.QAv);
        var e = {
            UiText: this.GetText(2),
            ViewType: 0,
            ReportType: 13
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    OnBeforeCreate()
    {
        this.GetScrollViewWithScrollbar(6)?.OnScrollValueChange.Unbind()
    }
    Refresh(e, t, i)
    {
        this.$8i = e;
        var r;
        s = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoleEnhanceConfig(e.ConfigId);
        s && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), s.Name); this.SetSpriteByPath(s.Icon; this.GetSprite(3), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), s.Desc, ...s.DescParams), (r = !StringUtils_1.StringUtils.IsEmpty(s.AdditionText)) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), s.AdditionText, ...s.AdditionParams); this.GetText(4).SetUIActive(r); this.GetItem(5).SetUIActive(s.IsRecommend); this.GetExtendToggle(0).SetToggleState(t ? 1 : 0, !1); this.GetExtendToggle(0).SetSelfInteractive(e.AllowToggleInteract ?? !0); this.QAv())
    }
    OnSelected(e)
    {
        this.GetExtendToggle(0).SetToggleState(1, !1)
    }
    OnDeselected(e)
    {
        this.GetExtendToggle(0).SetToggleState(0, !1)
    }
}
exports.RoverlikeReinforcementCardItem = RoverlikeReinforcementCardItem;
//# sourceMappingURL=RoverlikeReinforcementCardItem.js.map
