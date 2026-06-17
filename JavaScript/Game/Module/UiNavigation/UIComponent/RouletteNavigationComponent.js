"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteNavigationComponent = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    UiNavigationNewController_1 = require("../New/UiNavigationNewController"),
    HotKeyComponent_1 = require("./HotKeyComponent");
class RouletteNavigationComponent extends HotKeyComponent_1.HotKeyComponent {
    constructor() {
        super(...arguments), this.Nxo = void 0, this.Rqo = !1
    }
    OnPress() {
        this.Nxo = UiNavigationNewController_1.UiNavigationNewController.GetCurrentNavigationFocusListener(),
            this.Rqo = UiNavigationNewController_1.UiNavigationNewController.Interact(!0, this.GetHotKeyConfig()
                .Id)
    }
    OnRelease(e) {
        var t = UiNavigationNewController_1.UiNavigationNewController.GetCurrentNavigationFocusListener(),
            e = UiNavigationNewController_1.UiNavigationNewController.Interact(!1, e.Id);
        this.Nxo === t && this.Rqo && e && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RouletteNavigationComponentEmit)
    }
    OnRefreshSelfHotKeyState(e) {
        e = e.GetFocusListener();
        void 0 !== e && "Group1" === e.GroupName ? this.SetVisibleMode(2, !0) : this.SetVisibleMode(2, !1)
    }
}
exports.RouletteNavigationComponent = RouletteNavigationComponent;
//# sourceMappingURL=RouletteNavigationComponent.js.map
