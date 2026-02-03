"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FormationTrialItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class FormationTrialItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.fht = void 0, this.Ddt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite]
        ]
    }
    OnStart() {
        this.GetText(0).Clear(), this.fht && this.D$f(this.fht), this.fht = void 0, this.Ddt && this.wOf(this.Ddt), this.Ddt = void 0
    }
    SetNameText(t) {
        this.InAsyncLoading() ? this.fht = t : this.D$f(t)
    }
    SetTrialIcon(t) {
        this.InAsyncLoading() ? this.Ddt = t : this.wOf(t)
    }
    D$f(t) {
        var e = this.GetText(0);
        e.Clear(), e.SetText(t)
    }
    wOf(t) {
        t = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t);
        this.SetSpriteByPath(t, this.GetSprite(1), !1)
    }
}
exports.FormationTrialItem = FormationTrialItem;
//# sourceMappingURL=FormationTrialItem.js.map