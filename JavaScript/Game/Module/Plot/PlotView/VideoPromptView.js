"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.VideoPromptView = void 0;
const UE = require("ue"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager");
class VideoPromptView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.ydg = !1, this.Sdg = () => {
            var e = UiManager_1.UiManager.GetViewByName("VideoView");
            !this.ydg && e && (e = e.GetRootItem(), this.GetOriginalItem()
                .SetUIParent(e), this.ydg = !0)
        }, this.Mdg = () => {
            this.ydg && (this.GetOriginalItem()
                .SetUIParent(UiLayer_1.UiLayer.GetLayerRootUiItem(UiLayerType_1.ELayerType.Float)), this
                .ydg = !1)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        e.TextureId && (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetLogoPathByLanguage(e.TextureId),
            await this.SetTextureAsync(e, this.GetTexture(0)))
    }
    OnStart() {
        this.Sdg(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VideoViewShow, this.Sdg),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.VideoViewHide, this.Mdg)
    }
    OnAfterShow() {
        var e = this.OpenParam;
        e.AutoCloseTime && TimerSystem_1.TimerSystem.Delay(() => {
            this.CloseMe()
        }, e.AutoCloseTime * CommonDefine_1.MILLIONSECOND_PER_SECOND)
    }
    OnAfterHide() {
        this.Mdg(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VideoViewShow, this.Sdg),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.VideoViewHide, this.Mdg)
    }
}
exports.VideoPromptView = VideoPromptView;
//# sourceMappingURL=VideoPromptView.js.map
