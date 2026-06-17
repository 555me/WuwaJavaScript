"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifySetMovementMode extends TsAnimNotifyBase_1.default
{

    constructor()
    {

        super(...arguments);
        this.MovementMode = 0
    }
    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, t)
    {

        e = e.GetOwner();
        return e instanceof TsBaseCharacter_1.default && e.KuroSetMovementMode(
        {

            Mode: this.MovementMode,
            Context: "[TsAnimNotifySetMovementMode.K2_Notify]"
        }), !0
    }
    GetNotifyName()
    {

        return "设置移动模式"
    }
}
exports.default = TsAnimNotifySetMovementMode;
//# sourceMappingURL=TsAnimNotifySetMovementMode.js.map
