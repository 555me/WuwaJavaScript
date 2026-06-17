"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalActivityData = void 0;
const LogReportDefine_1 = require("../../../LogReport/LogReportDefine"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RegionalTerminalGameplayData_1 = require("./RegionalTerminalGameplayData");
class RegionalTerminalActivityData extends RegionalTerminalGameplayData_1.RegionalTerminalGameplayData {
    get b4c() {
        return ModelManager_1.ModelManager.ActivityModel.GetActivityById(this.GameplayId)
    }
    TerminalFunction(e) {
        if (this.b4c)
            if (this.GetShowState()) {
                var t = new LogReportDefine_1.AreaTerminalActivitySkipLogEvent,
                    r = (t.i_id = this.Id, this.b4c.CanPreOpen() && !this.b4c.IsUnLock());
                if (r) ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(this.b4c.Id), e?.(!
                    0), t.i_type = 3, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t);
                else if (ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckActivityTeleportHaveSubPackage(
                        this.b4c.Id)) ControllerHolder_1.ControllerHolder.ActivityController
                    .OpenActivityContentView(this.b4c), e?.(!0), this.b4c.GetPreGuideQuestFinishState() ? t.i_type =
                    4 : t.i_type = 2, ControllerHolder_1.ControllerHolder.LogReportController.LogReport(t);
                else {
                    r = this.b4c.LocalConfig.DownLoadSubPackageList;
                    for (const o of r)
                        for (const i of ConfigManager_1.ConfigManager.SubPackageConfig.GetDownLoadSubPackageById(o)
                                ?.Area ?? [])
                            if (ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(i))
                                return void ModelManager_1.ModelManager.SubPackageDownLoadModel
                                    .OpenBlockNeedReLoginConfirm();
                    ModelManager_1.ModelManager.SubPackageDownLoadModel
                        .OpenSubPackageDownLoadConfirmBySubPackageIds(this.b4c.LocalConfig.AreaTips, r)
                }
            } else e?.(!1);
        else e?.(!1)
    }
    BarFunction() {
        this.GetLockState() ? ControllerHolder_1.ControllerHolder.RegionalTerminalController
            .OpenTerminalOverviewView(this.Id) : this.TerminalFunction()
    }
    GetShowState() {
        return ModelManager_1.ModelManager.ActivityModel.IsActivityOpen(this.GameplayId)
    }
    GetRedDotName() {
        if (!this.GetLockState()) return this.b4c?.GetExternalButtonRedPointName() ?? void 0
    }
    GetRedDotId() {
        return this.b4c?.GetExternalButtonRedPointId() ?? 0
    }
    GetRedDotState() {
        return !this.GetLockState() && (this.b4c?.GetExternalButtonRedPointState() ?? !1)
    }
    GetLockState() {
        return !this.GetShowState() || !this.b4c?.IsUnLock()
    }
    GetRewardPreviewList() {
        var e = super.GetRewardPreviewList();
        return void 0 !== e && 0 < e.length || (e = this.b4c?.GetPreviewReward()) && 0 < e.length ? e : void 0
    }
    GetViewParams() {
        var e = this.GetLockState(),
            t = this.b4c.CanPreOpen() && e,
            e = !t && e;
        let r = 0;
        return this.b4c.HasPreOpenCondition() ? t || (r = this.b4c.PreOpenConditionGroupId) : r = this.b4c
            .ConditionGroupId, {
                ShowLockPanel: e,
                ShowButton: !e,
                LockClickFunc: () => {
                    ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityConditionView(this.b4c
                        .Id);
                    var e = new LogReportDefine_1.AreaTerminalActivitySkipLogEvent;
                    e.i_id = this.Id, e.i_type = 1, ControllerHolder_1.ControllerHolder.LogReportController
                        .LogReport(e)
                },
                LockTxtId: 0 < r ? LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(r) ?? "" :
                    "",
                ButtonTxtId: t ? "Terminal_Area_UnlockInAdvance" : this.GetGameplayConfig()
                    .UnlockButtonText
            }
    }
}
exports.RegionalTerminalActivityData = RegionalTerminalActivityData;
//# sourceMappingURL=RegionalTerminalActivityData.js.map
