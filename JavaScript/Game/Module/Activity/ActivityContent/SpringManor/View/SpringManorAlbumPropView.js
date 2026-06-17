"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorAlbumPropView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    DEFAULT_AUTO_CLOSE_TIME = 4e3;
class SpringManorAlbumPropView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.C5t = void 0, this.vOm = () => {
            this.C5t = void 0, this.CloseMe()
        }, this.nqe = () => {
            var e = this.OpenParam,
                e = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureById(e
                    .BrochureId);
            e && (e = {
                OpenTab: e.Type
            }, UiManager_1.UiManager.OpenView("Spring26AlbumView", e), this.CloseMe())
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.nqe]
        ]
    }
    OnBeforeDestroy() {
        this.Dyg()
    }
    OnBeforeShow() {
        this.Og(), this.C5t = TimerSystem_1.TimerSystem.Delay(this.vOm, DEFAULT_AUTO_CLOSE_TIME)
    }
    Og() {
        var e, i = this.OpenParam,
            r = ConfigManager_1.ConfigManager.SpringManorConfig?.GetSpringManorBrochureById(i.BrochureId),
            r = (r && (0 === (r = r.Type) ? (this.GetText(2)
                    ?.ShowTextNew("PrefabTextItem_1493464652_Text"), e = ConfigManager_1.ConfigManager
                    .UiResourceConfig.GetResourcePath("T_AlbumPropIcon01"), this.SetTextureByPath(e, this
                        .GetTexture(1))) : 1 === r && (this.GetText(2)
                    ?.ShowTextNew("PrefabTextItem_3103733560_Text"), e = ConfigManager_1.ConfigManager
                    .UiResourceConfig.GetResourcePath("T_AlbumPropIcon00"), this.SetTextureByPath(e, this
                        .GetTexture(1)))), ConfigManager_1.ConfigManager.SpringManorConfig
                ?.GetSpringManorBookItemById(i.ConfigId));
        r && this.GetText(3)
            ?.ShowTextNew(r?.DescriptionTitle)
    }
    Dyg() {
        this.C5t?.Valid() && (TimerSystem_1.TimerSystem.Remove(this.C5t), this.C5t = void 0)
    }
}
exports.SpringManorAlbumPropView = SpringManorAlbumPropView;
//# sourceMappingURL=SpringManorAlbumPropView.js.map
