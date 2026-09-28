"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeEventChoiceItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../../Manager/ControllerHolder");
GridProxyAbstract_1 = require("../../../../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../../../../Util/LguiUtil");
class RoverlikeEventChoiceItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.aWt = void 0;
        this.eUv = e =>
        {
            1 === e && this.$8i && this.aWt?.(this.$8i)
        }
    }
    BindOnItemSelect(e)
    {
        this.aWt = e
    }
    OnSelected(e)
    {
        this.GetExtendToggle(0).SetToggleState(1, !1)
    }
    OnDeselected(e)
    {
        this.GetExtendToggle(0).SetToggleState(0, !1)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText]];
        this.BtnBindInfo = [[0;
this.eUv]]
    }
    Refresh(e, t, r)
    {
        this.$8i = e, ConfigManager_1.ConfigManager.RoverlikeConfig.GetEventChoiceConfig(e.ConfigId) && (this.RefreshDescMode(); this.GetExtendToggle(0).SetToggleState(t ? 1 : 0, !1))
    }
    RefreshDescMode()
    {
        var e;
        this.$8i && (e = ConfigManager_1.ConfigManager.RoverlikeConfig.GetEventChoiceConfig(this.$8i.ConfigId)) && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), e.Desc, ...e.Params)
    }
    OnStart()
    {
        var e = {
            UiText: this.GetText(1),
            ViewType: 0,
            ReportType: 13
        };
        ControllerHolder_1.ControllerHolder.TermExplanationController.RegisterTextHyperlinkByParam(e)
    }
    OnBeforeDestroy()
    {
        ControllerHolder_1.ControllerHolder.TermExplanationController.UnRegisterTextHyperlink(this.GetText(1));
        this.aWt = void 0
    }
}
exports.RoverlikeEventChoiceItem = RoverlikeEventChoiceItem;
//# sourceMappingURL=RoverlikeEventChoiceItem.js.map
