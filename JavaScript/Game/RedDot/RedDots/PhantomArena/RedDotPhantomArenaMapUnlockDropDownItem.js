"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotPhantomArenaMapUnlockDropDownItem = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotPhantomArenaMapUnlockDropDownItem extends RedDotBase_1.RedDotBase
{

    OnGetParentName()
    {

        return "RedDotPhantomArenaMapUnlock"
    }
    OnGetEvents()
    {

        return [EventDefine_1.EEventName.OnPhantomArenaMapUnlockUpdate]
    }
    OnCheck(e)
    {

        return ModelManager_1.ModelManager.PhantomArenaModel?.GetMapUnlockRedDotById(e) ?? !1
    }
    IsMultiple()
    {

        return !0
    }
    GetParentCheckUid(e)
    {

        return ModelManager_1.ModelManager.PhantomArenaModel?.GetPermanentPhantomArenaActivityData()?.Id ?? 0
    }
}
exports.RedDotPhantomArenaMapUnlockDropDownItem = RedDotPhantomArenaMapUnlockDropDownItem;
//# sourceMappingURL=RedDotPhantomArenaMapUnlockDropDownItem.js.map
