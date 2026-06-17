"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
ControllerHolder_1 = require("../Manager/ControllerHolder");
TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
class TsAnimNotifyOpenQuickHack extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.DeviceId = 0;
        this.CloseWhenInteractFinish = !0;
        this.InteractFinishGameplayEventTag = void 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, r)
    {

        var e = e.GetOwner();
        t = this.DeviceId;
        return e instanceof TsBaseCharacter_1.default && e.CharacterActorComponent?.IsAutonomousProxy && 0 < t && ControllerHolder_1.ControllerHolder.QuickHackController.OpenQuickHack(t; e.GetEntityIdNoBlueprint(); this.CloseWhenInteractFinish; this.InteractFinishGameplayEventTag), !0
    }
    GetNotifyName()
    {

        return "开启快速破解"
    }
}
exports.default = TsAnimNotifyOpenQuickHack;
//# sourceMappingURL=TsAnimNotifyOpenQuickHack.js.map
