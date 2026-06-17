"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiBlurLogic = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    GlobalData_1 = require("../../../GlobalData"),
    UiLayerType_1 = require("../../Define/UiLayerType"),
    UiModel_1 = require("../../UiModel"),
    IPopViewWithCustomUiBlurItem_1 = require("./IPopViewWithCustomUiBlurItem");
class UiBlurLogic {
    static x_r(i) {
        if (i) {
            var r = i.GetOwner()
                .GetComponentByClass(UE.TsUiBlur_C.StaticClass());
            let e = void 0;
            r && (e = void 0 === r.OverrideItem ? i : r.OverrideItem.RootComponent, r.ApplyItem = i), e && r
                .EnableUiBlur ? UE.LGUIBPLibrary.SetGlobalBlurUIItem(e, i.GetWorld()) : (Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("Blur", 10, "还原模糊"), UE.LGUIBPLibrary.ResetGlobalBlurUIItem(i.GetWorld()))
        }
    }
    static w_r(e) {
        return e.IsCsViewProxy ? e.GetCsRootItem() : (0, IPopViewWithCustomUiBlurItem_1
                .isPopViewWithCustomUiBlurItem)(e) ? e.GetOverrideRootItem() : e.ChildPopView ? e.ChildPopView
            .GetPopViewRootItem() : e.GetBlurRootItem()
    }
    static SetNormalUiRenderAfterBlur(e) {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Blur", 10, "设置模糊", ["ViewName", e.Info.Name]), this.x_r(this.w_r(
            e))
    }
    static ResumeTopUiRenderAfterBlur() {
        var e = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Pop);
        e?.IsShowOrShowing || (e = (e = UiModel_1.UiModel.GetTopView(UiLayerType_1.ELayerType.Plot)) || UiModel_1
            .UiModel.GetTopView(UiLayerType_1.ELayerType.Normal)) ? this.SetNormalUiRenderAfterBlur(e) : (Log_1
            .Log.CheckDebug() && Log_1.Log.Debug("Blur", 10, "还原模糊"), UE.LGUIBPLibrary.ResetGlobalBlurUIItem(
                GlobalData_1.GlobalData.GameInstance.GetWorld()))
    }
}
exports.UiBlurLogic = UiBlurLogic;
//# sourceMappingURL=UiBlurLogic.js.map
