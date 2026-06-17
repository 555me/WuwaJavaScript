"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.HonamiStoryCollectComponent = void 0;
const HonamiStoryComponentBase_1 = require("./HonamiStoryComponentBase");
class HonamiStoryCollectComponent extends HonamiStoryComponentBase_1.HonamiStoryComponentBase {
    OnPress(o) {
        this.Logic && this.Logic.Collect()
    }
    OnRefreshSelfHotKeyState(o) {
        var t;
        !this.Logic || !(t = this.Logic.GetCurItem()) || 2 !== t.GetBackpackType() ? this.SetVisibleMode(2, !
            1) : this.SetVisibleMode(2, !0)
    }
}
exports.HonamiStoryCollectComponent = HonamiStoryCollectComponent;
//# sourceMappingURL=HonamiStoryCollectComponent.js.map
