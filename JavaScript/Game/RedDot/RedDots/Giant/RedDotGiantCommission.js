"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotGiantCommission = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
LocalStorage_1 = require("../../../Common/LocalStorage");
LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine");
RedDotBase_1 = require("../../RedDotBase");
class RedDotGiantCommission extends RedDotBase_1.RedDotBase
{
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.OnGiantCommissionRead]
    }
    OnCheck()
    {
        return !LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GiantCommissionRedDotClicked)
    }
}
exports.RedDotGiantCommission = RedDotGiantCommission;
//# sourceMappingURL=RedDotGiantCommission.js.map
