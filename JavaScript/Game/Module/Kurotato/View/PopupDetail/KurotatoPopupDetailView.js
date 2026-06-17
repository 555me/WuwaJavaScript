"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoPopupDetailView = void 0;
const UE = require("ue"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    KurotatoAttributePanel_1 = require("../Overview/KurotatoAttributePanel");
class KurotatoPopupDetailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.G1c = new KurotatoAttributePanel_1.KurotatoAttributePanel, this.I5t = () => {
            this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.I5t]
        ]
    }
    async OnBeforeStartAsync() {
        await this.G1c.CreateThenShowByActorAsync(this.GetItem(0)
            .GetOwner())
    }
}
exports.KurotatoPopupDetailView = KurotatoPopupDetailView;
//# sourceMappingURL=KurotatoPopupDetailView.js.map
