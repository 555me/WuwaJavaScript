"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TotalTopUp37VideoFullScreenView = exports.TotalTopUp37VideoFullScreenParam = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../../Core/Common/Info");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem");
VIDEO_MATERIAL_ID = "M_VideoTextureMat_RectClip";
class TotalTopUp37VideoFullScreenParam
{
    constructor()
    {
        this.ResourcePath = "";
        this.OnClose = void 0
    }
}
exports.TotalTopUp37VideoFullScreenParam = TotalTopUp37VideoFullScreenParam;
class TotalTopUp37VideoFullScreenView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Qyi = void 0;
        this.pDe = void 0;
        this.I5t = () =>
        {
            this.CloseMe(() => this.pDe?.OnClose?.())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture]]
    }
    async OnBeforeStartAsync()
    {
        this.pDe = this.OpenParam;
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0));
        this.Qyi.SetCloseCallBack(this.I5t);
        this.Qyi.SetTitleTextActive(!1);
        this.Qyi.SetTitleIconVisible(!1);
        this.Qyi.SetHelpBtnActive(!1)
    }
    OnStart()
    {
        this.jTM()
    }
    jTM()
    {
        this.pDe?.ResourcePath && 2 === Info_1.Info.PlatformType && this.$TM()
    }
    async $TM()
    {
        var e = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(VIDEO_MATERIAL_ID);
        await this.SetTextureCustomMaterialAsync(e ?? ""; this.GetTexture(1))
    }
}
exports.TotalTopUp37VideoFullScreenView = TotalTopUp37VideoFullScreenView;
//# sourceMappingURL=TotalTopUp37VideoFullScreenView.js.map
