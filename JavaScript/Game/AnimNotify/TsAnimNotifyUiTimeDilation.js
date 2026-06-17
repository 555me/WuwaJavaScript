"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
const TsAnimNotifyBase_1 = require("./TsAnimNotifyBase");
TsBaseCharacter_1 = require("../Character/TsBaseCharacter");
class TsAnimNotifyUiTimeDilation extends TsAnimNotifyBase_1.default
{

    Constructor()
    {

        super.Constructor()
    }
    K2_Notify(e, s)
    {

        return e.GetOwner() instanceof TsBaseCharacter_1.default
    }
}
exports.default = TsAnimNotifyUiTimeDilation;
//# sourceMappingURL=TsAnimNotifyUiTimeDilation.js.map
