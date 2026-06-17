"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ToolWindowView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    HotPatch_1 = require("../../../../Launcher/HotPatch"),
    GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../GameSettings/GameSettingsManager"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ToolWindowButtonItem_1 = require("./ToolWindowButtonItem");
class ToolWindowView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.UBi = void 0, this.ABi = void 0, this.Lic = void 0, this.$8u = void 0, this
            .PBi = () => {
                UiManager_1.UiManager.OpenView("LogUploadView")
            }, this.xBi = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(168);
                e.FunctionMap.set(2, () => {
                    var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(186);
                    e.SetAfterShowFunction(() => {
                        HotPatch_1.HotPatch.ClearPatch()
                    }), e.SetCloseFunction(() => {
                        HotPatch_1.HotPatch.ClearPatch()
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(
                        e)
                }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
            }, this.wic = () => {
                UiManager_1.UiManager.OpenView("NetworkDetectionView")
            }, this.W8u = () => {
                UiManager_1.UiManager.OpenView("VulkanSetView")
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetText(0)
            .ShowTextNew("PrefabTextItem_HotfixTool_Text"), this.ABi = new ToolWindowButtonItem_1
            .ToolWindowButtonItem(this.GetItem(1));
        var e = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("PrefabTextItem_HotfixTool_clear_Text"),
            e = (this.ABi.SetText(e), this.ABi.BindCallback(this.xBi), ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath("SP_Tool_Clean")),
            e = (this.ABi.RefreshIcon(e, () => {
                    this.ABi.SetIconVisible(!0)
                }), this.UBi = new ToolWindowButtonItem_1.ToolWindowButtonItem(this.GetItem(2)), MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew("PrefabTextItem_HotfixTool_upload_Text")),
            e = (this.UBi.SetText(e), this.UBi.BindCallback(this.PBi), ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath("SP_Tool_Upload")),
            e = (this.UBi.RefreshIcon(e, () => {
                    this.UBi.SetIconVisible(!0)
                }), this.Lic = new ToolWindowButtonItem_1.ToolWindowButtonItem(this.GetItem(3)), ConfigManager_1
                .ConfigManager.TextConfig.GetMultiTextByKey("NetworkDetection_Title")),
            e = (this.Lic.SetText(e), this.Lic.BindCallback(this.wic), ConfigManager_1.ConfigManager
                .UiResourceConfig.GetResourcePath("SP_IconNet")),
            e = (this.Lic.RefreshIcon(e, () => {
                this.Lic.SetIconVisible(!0)
            }), ConfigManager_1.ConfigManager.MenuBaseConfig.GetMenuConfigByFunctionId(GameSettingsDefine_1
                .EFunction.Vulkan)),
            e = GameSettingsManager_1.GameSettingsManager.CheckConfigValidByCheckList(e)[0];
        this.GetItem(4)
            .SetUIActive(e), e && (this.$8u = new ToolWindowButtonItem_1.ToolWindowButtonItem(this.GetItem(4)),
                e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey("ToolsImageSet_Text"), this.$8u
                .SetText(e), this.$8u.BindCallback(this.W8u), e = ConfigManager_1.ConfigManager.UiResourceConfig
                .GetResourcePath("SP_IconVulkan"), this.$8u.RefreshIcon(e, () => {
                    this.$8u.SetIconVisible(!0)
                }))
    }
}
exports.ToolWindowView = ToolWindowView;
//# sourceMappingURL=ToolWindowView.js.map
