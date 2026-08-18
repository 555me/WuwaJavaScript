"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.OpenSystemInformationView = void 0;
const CustomPromise_1 = require("../../../../Core/Common/CustomPromise");
InfoDisplayGroupById_1 = require("../../../../Core/Define/ConfigQuery/InfoDisplayGroupById");
ConfigManager_1 = require("../../../Manager/ConfigManager");
InfoDisplayController_1 = require("../../../Module/InfoDisplay/InfoDisplayController");
OpenSystemBase_1 = require("./OpenSystemBase");
class OpenSystemInformationView extends OpenSystemBase_1.OpenSystemBase
{
    async ExecuteOpenView(e, o)
    {
        const r = new CustomPromise_1.CustomPromise;
        var n = e =>
        {
            r.SetResult(e)
        };
        i = {
            FadeBeforeHide: e.FadeInScreenWhenClose ?? !1
        };
        s = e.InformationViewConfig?.InfoDisplayGroup ?? 0;
        let a = !1;
        if (s) a = InfoDisplayController_1.InfoDisplayController.OpenInfoDisplayGroup(s, n, i; 9 === o?.Type);
        else
        {
            if (!e.BoardId) return !1;
            a = InfoDisplayController_1.InfoDisplayController.OpenInfoDisplay(e.BoardId, n, i; 9 === o?.Type)
        }
        return !!a && r.Promise
    }
    GetViewName(e)
    {
        let o = void 0;
        var r = e.InformationViewConfig?.InfoDisplayGroup ?? 0;
        r = 0 < r ? InfoDisplayGroupById_1.configInfoDisplayGroupById.GetConfig(r) : void 0;
        r = 0 < (r?.InfoList?.length ?? 0) ? r.InfoList[0] : e.BoardId;
        e = ConfigManager_1.ConfigManager.InfoDisplayModuleConfig.GetInfoDisplayType(r);
        return 1 === e ? o = "InfoDisplayTypeOneView" : 2 === e ? o = "InfoDisplayTypeTwoView" : 3 === e ? o = "InfoDisplayTypeThreeView" : 4 === e ? o = "InfoDisplayTypeFourNewView" : 5 === e && (o = "InfoDisplayTypeFiveView"), o
    }
}
exports.OpenSystemInformationView = OpenSystemInformationView;
//# sourceMappingURL=OpenSystemInformationView.js.map
