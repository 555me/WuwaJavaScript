"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CommonKeySettingView = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    CommonKeySettingPanel_1 = require("./CommonKeySettingPanel");
class CommonKeySettingView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.Owi = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UITexture]
        ]
    }
    async OnBeforeStartAsync() {
        this.Qyi = new PopupCaptionItem_1.PopupCaptionItem, this.Qyi.SetCloseCallBack(() => {
            this.CloseMe()
        });
        var e = this.OpenParam?.Type ?? 0,
            e = (this.Owi = new CommonKeySettingPanel_1.CommonKeySettingPanel(e), []),
            t = this.GetItem(0),
            t = (e.push(this.Qyi.CreateThenShowByActorAsync(t.GetOwner())), this.GetItem(1));
        e.push(this.Owi.CreateThenShowByResourceIdAsync("UiItem_HandleSet", t)), await Promise.all(e)
    }
    OnStart() {
        this.UR1()
    }
    UR1() {
        var e = this.OpenParam;
        e?.BgSourceId && (e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e.BgSourceId), this
            .SetTextureByPath(e, this.GetTexture(2)))
    }
}
exports.CommonKeySettingView = CommonKeySettingView;
//# sourceMappingURL=CommonKeySettingView.js.map
