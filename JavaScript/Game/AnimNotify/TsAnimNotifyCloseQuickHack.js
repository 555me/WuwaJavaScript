"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase"),
    TsBaseCharacter_1 = require("../Character/TsBaseCharacter"),
    ControllerHolder_1 = require("../Manager/ControllerHolder");
class TsAnimNotifyCloseQuickHack extends TsAnimNotifyBase_1.default {
    Constructor() {
        super.Constructor()
    }
    K2_Notify(e, r) {
        return e.GetOwner() instanceof TsBaseCharacter_1.default && ControllerHolder_1.ControllerHolder
            .QuickHackController.CloseQuickHack(), !0
    }
    GetNotifyName() {
        return "关闭快速破解"
    }
}
exports.default = TsAnimNotifyCloseQuickHack;
//# sourceMappingURL=TsAnimNotifyCloseQuickHack.js.map
