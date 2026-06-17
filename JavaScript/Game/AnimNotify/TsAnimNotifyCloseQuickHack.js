"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ControllerHolder_1 = require("../Manager/ControllerHolder");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyCloseQuickHack extends TsAnimNotifyBase_1.default
{

    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, r)
    {

        e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && e.CharacterActorComponent?.IsAutonomousProxy && ControllerHolder_1.ControllerHolder.QuickHackController.CloseQuickHack(), !0
    }
    GetNotifyName()
    {

        return "关闭快速破解"
    }
}
exports.default = TsAnimNotifyCloseQuickHack;
//# sourceMappingURL=TsAnimNotifyCloseQuickHack.js.map
