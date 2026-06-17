"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotPhantomArenaRole = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotPhantomArenaRole extends RedDotBase_1.RedDotBase
{

    OnGetParentName()
    {

        return "RedDotPhantomArenaActivity"
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.OnPhantomArenaRoleRewardUpdate]
    }
    IsMultiple()
    {

        return !0
    }
    OnCheck(e)
    {

        return 0 !== e && ModelManager_1.ModelManager.PhantomArenaModel.GetRoleRewardRedDot(e)
    }
}
exports.RedDotPhantomArenaRole = RedDotPhantomArenaRole;
//# sourceMappingURL=RedDotPhantomArenaRole.js.map
