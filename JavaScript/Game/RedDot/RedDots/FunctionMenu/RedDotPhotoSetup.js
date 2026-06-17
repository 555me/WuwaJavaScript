"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RedDotPhotoSetup = void 0;
const Info_1 = require("../../../../Core/Common/Info");
Protocol_1 = require("../../../../Core/Define/Net/Protocol");
EventDefine_1 = require("../../../Common/Event/EventDefine");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
RedDotBase_1 = require("../../RedDotBase");
class RedDotPhotoSetup extends RedDotBase_1.RedDotBase
{

    OnGetEvents()
    {

        return [EventDefine_1.EEventName.RedDotPhotoSetup, EventDefine_1.EEventName.OnServerStorageInfoInited]
    }
    OnGetParentName()
    {

        return "FunctionPhotograph"
    }
    OnCheck()
    {

        var e = ConfigManager_1.ConfigManager.PhotographConfig?.GetAllPhotoSetupConfig();
        if (e && 0 !== e.length)
        {

            var o = ModelManager_1.ModelManager.ServerStorageModel.Get(Protocol_1.Aki.Protocol.Wjg.Proto_Photography);
            r = Info_1.Info.IsPs5Platform();
            for (const n of e)
                if ((!r || n.IsShowInPS5) && n.IsShowRedDot && !o.Has(n.Id)) return !0
        }
        return !1
    }
}
exports.RedDotPhotoSetup = RedDotPhotoSetup;
//# sourceMappingURL=RedDotPhotoSetup.js.map
