"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityPoiController = void 0;
const RoleGuideActivityById_1 = require("../../../../../Core/Define/ConfigQuery/RoleGuideActivityById");
ActivityControllerBase_1 = require("../../ActivityControllerBase");
ActivityRoleGuideData_1 = require("../RoleGuide/ActivityRoleGuideData");
ActivitySubViewRoleGuide_1 = require("../RoleGuide/ActivitySubViewRoleGuide");
ActivityPoiData_1 = require("./ActivityPoiData");
ActivityPoiSubView_1 = require("./ActivityPoiSubView");
class ActivityPoiController extends ActivityControllerBase_1.ActivityControllerBase
{
    OnOpenView(i)
    {}
    OnGetActivityResource(i)
    {
        return 1 !== RoleGuideActivityById_1.configRoleGuideActivityById.GetConfig(i.Id)?.ClientPrefabType ? "UiItem_ActivityRoleGuide" : "UiItem_Activity37POI"
    }
    OnCreateSubPageComponent(i)
    {
        return new(1 !== RoleGuideActivityById_1.configRoleGuideActivityById.GetConfig(i.Id)?.ClientPrefabType ? ActivitySubViewRoleGuide_1.ActivitySubViewRoleGuide : ActivityPoiSubView_1.ActivityPoiSubView)
    }
    OnCreateActivityData(i)
    {
        return new(1 !== RoleGuideActivityById_1.configRoleGuideActivityById.GetConfig(i.s5n)?.ClientPrefabType ? ActivityRoleGuideData_1.ActivityRoleGuideData : ActivityPoiData_1.ActivityPoiData)
    }
    OnGetIsOpeningActivityRelativeView()
    {
        return !1
    }
}
exports.ActivityPoiController = ActivityPoiController;
//# sourceMappingURL=ActivityPoiController.js.map
