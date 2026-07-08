"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RedDotRoleFavorTab = void 0;
const Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotRoleFavorTab extends RedDotBase_1.RedDotBase
{
    OnGetEvents()
    {
        return [EventDefine_1.EEventName.RoleLangCustomFuncClicked]
    }
    OnCheck(e)
    {
        var o = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_RoleLangCustomFuncClicked);
        return !o.Get() || !o.Get()
    }
}
exports.RedDotRoleFavorTab = RedDotRoleFavorTab;
//# sourceMappingURL=RedDotRoleFavorTab.js.map
