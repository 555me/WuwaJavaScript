"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UiBehaviourUiBlur = void 0;
const UE = require("ue");
GlobalData_1 = require("../../../GlobalData");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiLayerType_1 = require("../../Define/UiLayerType");
UiManager_1 = require("../../UiManager");
UiBlurLogic_1 = require("./UiBlurLogic");
class UiBehaviourUiBlur
{
    constructor()
    {
        this.A_r = void 0;
        this.CurrentView = void 0;
        this.fXn = !1
    }
    OnAfterUiStart()
    {
        0 != (this.A_r & UiLayerType_1.UIBLUR_TYPE) && (this.fXn = !0, UiBlurLogic_1.UiBlurLogic.SetNormalUiRenderAfterBlur(this.CurrentView), UiBehaviourUiBlur.Gah.add(this.CurrentView.GetViewId()); this.kah())
    }
    OnAfterUiShow()
    {
        !this.fXn || this.SIy() || (this.MIy(), UiBlurLogic_1.UiBlurLogic.SetNormalUiRenderAfterBlur(this.CurrentView))
    }
    SIy()
    {
        var r = this.CurrentView?.GetViewId();
        for (const e of UiBehaviourUiBlur.Gah)
            if (e !== r)
            {
                var i = UiManager_1.UiManager.GetView(e);
                if (i && (i.IsStartOrStarting || i.IsShowOrShowing || i.IsHiding) && ConfigManager_1.ConfigManager.UiViewConfig?.GetUiShowConfig(i.Info.Name)?.PartialBlur) return !0
            } return !1
    }
    MIy()
    {
        ConfigManager_1.ConfigManager.UiViewConfig?.GetUiShowConfig(this.CurrentView.Info.Name)?.PartialBlur ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.kuro.LGUIBlurTexture.save 1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.kuro.LGUIBlurTexture.save 0")
    }
    kah()
    {
        var r;
        this.fXn && (r = Array.from(UiBehaviourUiBlur.Gah).pop()) && (r = UiManager_1.UiManager.GetView(r)) && (ConfigManager_1.ConfigManager.UiViewConfig.GetUiShowConfig(r.Info.Name).PartialBlur ? UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.kuro.LGUIBlurTexture.save 1") : UE.KismetSystemLibrary.ExecuteConsoleCommand(GlobalData_1.GlobalData.World, "r.kuro.LGUIBlurTexture.save 0"))
    }
    RefreshBlur()
    {
        this.fXn && UiBlurLogic_1.UiBlurLogic.SetNormalUiRenderAfterBlur(this.CurrentView)
    }
    ChangeNeedBlurState(r)
    {
        this.fXn = r
    }
    SetCurrentLayer(r)
    {
        this.A_r = r
    }
    SetViewInfo(r)
    {
        this.CurrentView = r
    }
    OnBeforeDestroy()
    {
        UiBehaviourUiBlur.Gah.delete(this.CurrentView.GetViewId());
        this.kah();
        this.fXn && (this.A_r === UiLayerType_1.ELayerType.Pop || this.IsCurrentViewPartialBlur()) && UiBlurLogic_1.UiBlurLogic.ResumeTopUiRenderAfterBlur()
    }
    IsCurrentViewPartialBlur()
    {
        return !(!this.fXn || !this.CurrentView?.Info?.Name) && (ConfigManager_1.ConfigManager.UiViewConfig?.GetUiShowConfig(this.CurrentView.Info.Name)?.PartialBlur ?? !1)
    }
}(exports.UiBehaviourUiBlur = UiBehaviourUiBlur).Gah = new Set;
//# sourceMappingURL=UiBehaviorUiBlur.js.map
