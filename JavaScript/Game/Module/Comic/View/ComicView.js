"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ComicView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ComicPanel_1 = require("./ComicPanel");
class ComicView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.UZC = void 0, this.DZC = () => {
            this.CloseMe()
        }, this.xZC = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    GetExtraResourceId(e) {
        return ConfigManager_1.ConfigManager.ComicConfig.GetComicDisplayConfig(e)?.ResourceId ?? ""
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = (this.UZC = new ComicPanel_1.ComicPanel, {
                ComicConfigId: e,
                OnSkip: this.DZC,
                OnComplete: this.xZC
            });
        await this.UZC.CreateThenShowByActorAsync(this.GetItem(0).GetOwner(), e)
    }
}
exports.ComicView = ComicView;
//# sourceMappingURL=ComicView.js.map