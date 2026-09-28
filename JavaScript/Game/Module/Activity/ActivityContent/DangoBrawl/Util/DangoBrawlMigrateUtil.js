"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlMigrateUtil = void 0;
const EventDefine_1 = require("../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../../Manager/ModelManager");
DangoBrawlDefine_1 = require("../DangoBrawlDefine");
DangoBrawlServerData_1 = require("../DangoBrawlServerData");
class DangoBrawlMigrateUtil
{
    static MoveItemsToBenchDataOnly(e)
    {
        var a = ModelManager_1.ModelManager.DangoBrawlModel?.GetTouchController();
        if (a)
        {
            var r = a.Data.BagpackData;
            t = a.Data.BenchData;
            for (const o of e)
            {
                var n = DangoBrawlServerData_1.DangoBrawlBenchServerData.MakeData(o.MyUid, o.MyConfigId);
                r.RemoveItemData(o.MyUid), t.AddItemDataToMap(n, void 0, o.MyRotation)
            }
        }
    }
    static EmitBagToBenchForItems(e)
    {
        for (const a of e) EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlBagOperated, DangoBrawlDefine_1.EBagOpKind.BagToBench, a.MyUid)
    }
}
exports.DangoBrawlMigrateUtil = DangoBrawlMigrateUtil;
//# sourceMappingURL=DangoBrawlMigrateUtil.js.map
