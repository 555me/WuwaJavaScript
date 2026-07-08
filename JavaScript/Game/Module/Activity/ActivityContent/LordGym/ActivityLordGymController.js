"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityLordGymController = void 0;
const Protocol_1 = require("../../../../../Core/Define/Net/Protocol");
ModelManager_1 = require("../../../../Manager/ModelManager");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
LordGymActivityData_1 = require("./LordGymActivityData");
LordGymThird5ActivitySubView_1 = require("./LordGymThird5ActivitySubView");
class ActivityLordGymController extends ActivityControllerBase_1.ActivityControllerBase
{
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
    OnOpenView(e)
    {}
    OnGetActivityResource(e)
    {
        return "UiItem_LordGym35Main"
    }
    OnCreateSubPageComponent(e)
    {
        return new LordGymThird5ActivitySubView_1.LordGymThird5ActivitySubView
    }
    OnCreateActivityData(e)
    {
        return new LordGymActivityData_1.LordGymActivityData
    }
    static GetCurrentActivityData()
    {
        var e = ModelManager_1.ModelManager.ActivityModel?.GetCurrentActivitiesByType(Protocol_1.Aki.Protocol.uks.Proto_NewLordGym);
        let t = void 0;
        return e?.forEach(e =>
        {
            t = e
        }), t
    }
}
exports.ActivityLordGymController = ActivityLordGymController;
//# sourceMappingURL=ActivityLordGymController.js.map
