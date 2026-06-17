"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MediumItemGridProhibitComponent = void 0;
const UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    MediumItemGridVisibleComponent_1 = require("./MediumItemGridVisibleComponent");
class MediumItemGridProhibitComponent extends MediumItemGridVisibleComponent_1.MediumItemGridVisibleComponent {
    GetResourceId() {
        return "UiItem_ItemLock"
    }
    async PlayUnlockAnim() {
        var e = (await this.GetAsync())
            .GetRootItem();
        e?.IsValid() && await new UiSequencePlayer_1.UiSequencePlayer(e)
            .LitePlayAsync("Unlock")
    }
}
exports.MediumItemGridProhibitComponent = MediumItemGridProhibitComponent;
//# sourceMappingURL=MediumItemGridProhibitComponent.js.map
