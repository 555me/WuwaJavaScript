"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MenuDetailPopViewItemView = exports.MenuDetailPopViewItemPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    MediaPlayer_1 = require("../../Common/MediaPlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    VIDEO_NAME = "MenuDetailPopViewItemPanel";
class MenuDetailPopViewItemPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Yzt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        return this.Yzt = new MenuDetailPopViewItemView(this.GetText(1), this.GetTexture(0), (e, t) => {
            this.SetTextureByPath(e, t)
        }), Promise.resolve()
    }
    RefreshByData(e) {
        this.Yzt?.RefreshByData(e)
    }
    OnBeforeDestroy() {
        this.Yzt?.Clear(), this.Yzt = void 0
    }
}
exports.MenuDetailPopViewItemPanel = MenuDetailPopViewItemPanel;
class MenuDetailPopViewItemView {
    constructor(e, t, i) {
        this.jsi = void 0, this.RnC = void 0, this.bnC = () => {}, this.wNo = void 0, this.hJ = ResourceSystem_1
            .ResourceSystem.InvalidId, this.jsi = e, this.RnC = t, this.bnC = i
    }
    RefreshByData(e) {
        var t = this.jsi;
        t?.SetUIActive(0 < e.Title.length), t && 0 < e.Title.length && LguiUtil_1.LguiUtil.SetLocalTextNew(t, e
                .Title), 0 === e.ShowType ? this.bnC(e.ResourcePath, this.RnC) : 1 !== e.ShowType && 2 !== e
            .ShowType || (this.wNo = this.wNo ?? new MediaPlayer_1.MediaPlayer(this.RnC), 2 === Info_1.Info
                .PlatformType ? this.pah()
                .then(() => {
                    this.wNo?.PlayVideo(VIDEO_NAME, e.ResourcePath, !0)
                }) : this.wNo?.PlayVideo(VIDEO_NAME, e.ResourcePath, !0))
    }
    Clear() {
        this.wNo?.Clear(), this.wNo = void 0, this.X3i()
    }
    async pah() {
        const t = new CustomPromise_1.CustomPromise;
        this.X3i();
        var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("M_VideoTextureMat_RectClip");
        UE.KuroRenderingRuntimeBPPluginBPLibrary.GetRHIName()
            .includes("Vulkan") ? Log_1.Log.CheckInfo() && Log_1.Log.Info("TextLanguageSearch", 47,
                "[not] switch material to M_VideoTextureMat_RectClip_InvY2", ["GetRHIName()", UE
                    .KuroRenderingRuntimeBPPluginBPLibrary.GetRHIName()
                ], ["SupportVulkan()", UE.KuroRenderingRuntimeBPPluginBPLibrary.SupportVulkan()]) : (Log_1.Log
                .CheckInfo() && Log_1.Log.Info("TextLanguageSearch", 47,
                    "switch material to M_VideoTextureMat_RectClip", ["GetRHIName()", UE
                        .KuroRenderingRuntimeBPPluginBPLibrary.GetRHIName()
                    ], ["SupportVulkan()", UE.KuroRenderingRuntimeBPPluginBPLibrary.SupportVulkan()]), this.hJ =
                ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.MaterialInterface, e => {
                    this.RnC.SetCustomUIMaterial(e), t.SetResult()
                }, 102, "Ui.SettingUi"), await t.Promise)
    }
    X3i() {
        this.hJ !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(
            this.hJ), this.hJ = ResourceSystem_1.ResourceSystem.InvalidId)
    }
}
exports.MenuDetailPopViewItemView = MenuDetailPopViewItemView;
//# sourceMappingURL=MenuDetailPopViewItemPanel.js.map
