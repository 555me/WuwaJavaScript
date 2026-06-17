"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SheriffReportRecordItem = void 0;
const UE = require("ue"),
    PublicUtil_1 = require("../../../../Common/PublicUtil"),
    TimeUtil_1 = require("../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class SheriffReportRecordItem extends UiTabViewBase_1.UiTabViewBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        var e = this.ExtraParams,
            e = ModelManager_1.ModelManager.SheriffModel.GetCriminalInfo(e),
            i = ConfigManager_1.ConfigManager.SheriffConfig.GetCriminalConfigById(e.CriminalId),
            e = ConfigManager_1.ConfigManager.SheriffConfig.GetIdentityConfigById(e.Identity),
            i = ModelManager_1.ModelManager.SheriffModel.GetAnomalyInfo(i.SheriffAnomalyId),
            r = ConfigManager_1.ConfigManager.SheriffConfig.GetEndingConfigById(i.EndingId),
            e = PublicUtil_1.PublicUtil.GetConfigTextByKey(e.Name),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "Sheriff_EventProgress_18", e), LguiUtil_1
                .LguiUtil.SetLocalTextNew(this.GetText(3), r.Context), this.SetTextureByPath(r.Icon, this
                    .GetTexture(0)), TimeUtil_1.TimeUtil.GetDataFromTimeStamp(i.EndingTime));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "Sheriff_EventProgress_20", e.Year, e.Month, e.Day)
    }
}
exports.SheriffReportRecordItem = SheriffReportRecordItem;
//# sourceMappingURL=SheriffReportRecordItem.js.map
