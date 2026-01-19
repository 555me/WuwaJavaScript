"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KujiLongTimeToTriggerComponent = void 0;
const UiManager_1 = require("../../../Ui/UiManager"),
    LongTimeToTriggerComponent_1 = require("./LongTimeToTriggerComponent");
class KujiLongTimeToTriggerComponent extends LongTimeToTriggerComponent_1.LongTimeToTriggerComponent {
    constructor() {
        super(...arguments), this.iDm = void 0
    }
    OnInit() {
        this.iDm = UiManager_1.UiManager.GetViewByName("PrizeDrawingTearView")
    }
    OnHandleLongPressRefresh(e) {
        this.iDm && this.iDm.OnGamepadHold(e)
    }
    OnPressAction() {
        this.iDm && this.iDm.OnGamepadPress()
    }
    OnReleaseAction() {
        this.iDm && this.iDm.OnGamepadRelease()
    }
    OnRefreshSelfHotKeyState(e) {
        var i = UiManager_1.UiManager.GetViewByName("PrizeDrawingTearView");
        i ? this.SetVisibleMode(2, i.GetGamepadCanPress()) : this.SetVisibleMode(2, !1)
    }
}
exports.KujiLongTimeToTriggerComponent = KujiLongTimeToTriggerComponent;
//# sourceMappingURL=KujiLongTimeToTriggerComponent.js.map