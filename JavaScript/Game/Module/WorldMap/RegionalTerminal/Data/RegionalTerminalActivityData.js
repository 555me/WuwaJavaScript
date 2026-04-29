"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalActivityData = void 0;
const LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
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
                var t = this.b4c.CanPreOpen() && !this.b4c.IsUnLock();
                if (t) ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityById(this.b4c.Id), e?.(!0);
                else if (ModelManager_1.ModelManager.SubPackageDownLoadModel.CheckActivityTeleportHaveSubPackage(this.b4c.Id)) ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityContentView(this.b4c), e?.(!0);
                else {
                    t = this.b4c.LocalConfig.AreaList;
                    for (const r of t)
                        if (ControllerHolder_1.ControllerHolder.ResourceManagerController.IsNeedReOpenMap(r)) return void ModelManager_1.ModelManager.SubPackageDownLoadModel.OpenBlockNeedReLoginConfirm();
                    ModelManager_1.ModelManager.SubPackageDownLoadModel.OpenSubPackageDownLoadConfirm(this.b4c.LocalConfig.AreaTips, t)
                }
            } else e?.(!1);
        else e?.(!1)
    }
    BarFunction() {
        this.GetLockState() ? ControllerHolder_1.ControllerHolder.RegionalTerminalController.OpenTerminalOverviewView(this.Id) : this.TerminalFunction()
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
    GetViewParams() {
        var e = this.GetLockState(),
            t = this.b4c.CanPreOpen() && e,
            e = !t && e;
        let r = 0;
        return this.b4c.HasPreOpenCondition() ? t || (r = this.b4c.PreOpenConditionGroupId) : r = this.b4c.ConditionGroupId, {
            ShowLockPanel: e,
            ShowButton: !e,
            LockClickFunc: () => {
                ControllerHolder_1.ControllerHolder.ActivityController.OpenActivityConditionView(this.b4c.Id)
            },
            LockTxtId: 0 < r ? LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(r) ?? "" : "",
            ButtonTxtId: t ? "Terminal_Area_UnlockInAdvance" : this.GetGameplayConfig().UnlockButtonText
        }
    }
}
exports.RegionalTerminalActivityData = RegionalTerminalActivityData;
//# sourceMappingURL=RegionalTerminalActivityData.js.map