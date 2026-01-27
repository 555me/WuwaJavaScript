"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RegionalTerminalFunctionData = void 0;
const StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ConditionGroupData_1 = require("../../../Activity/ConditionGroupData"),
    RegionalTerminalGameplayData_1 = require("./RegionalTerminalGameplayData");
class RegionalTerminalFunctionData extends RegionalTerminalGameplayData_1.RegionalTerminalGameplayData {
    constructor() {
        super(...arguments), this.XBf = () => {
            var a = [];
            const r = ConfigManager_1.ConfigManager.FunctionConfig.GetFunctionCondition(this.GameplayId).OpenConditionId;
            var e = ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(r);
            for (const r of e) {
                var t, n = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(r);
                let e = -1;
                if (!StringUtils_1.StringUtils.IsEmpty(n.Description)) {
                    n.AccessId && (t = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(n.AccessId), e = t.SkipName);
                    const o = {
                        ConditionId: r,
                        ConditionTextId: n.Description,
                        IsFinished: ModelManager_1.ModelManager.RegionalTerminalModel.GetFuncIdConditionFinishedState(this.GameplayId, r),
                        AccessId: n.AccessId,
                        AccessType: e
                    };
                    a.push(o)
                }
            }
            const o = new ConditionGroupData_1.ConditionGroupData(r, a);
            UiManager_1.UiManager.OpenView("CommonConditionView", o)
        }
    }
    TerminalFunction(e) {
        ControllerHolder_1.ControllerHolder.FunctionController.OpenFunctionRelateView(this.GameplayId), e?.(!0)
    }
    BarFunction() {
        var e;
        this.GetLockState() ? ControllerHolder_1.ControllerHolder.RegionalTerminalController.OpenTerminalOverviewView(this.Id) : (e = this.GetGameplayConfig()).AreaForbiddenTips && !ModelManager_1.ModelManager.RegionalTerminalModel.CheckGameplayAreaAvailable(this.Id) ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(e.AreaForbiddenTips) : this.TerminalFunction()
    }
    GetShowState() {
        return ModelManager_1.ModelManager.FunctionModel.IsShow(this.GameplayId)
    }
    GetRedDotName() {
        if (!this.GetLockState()) return ModelManager_1.ModelManager.FunctionModel.GetFunctionItemRedDotName(this.GameplayId)
    }
    GetRedDotId() {
        return 0
    }
    GetRedDotState() {
        var e;
        return !(this.GetLockState() || !(e = this.GetRedDotName()) || !(e = ModelManager_1.ModelManager.RedDotModel.GetRedDot(e)) || !e.IsRedDotActive())
    }
    GetLockState() {
        return !ModelManager_1.ModelManager.FunctionModel.IsOpen(this.GameplayId)
    }
    GetViewParams() {
        var e = ConfigManager_1.ConfigManager.FunctionConfig.GetFunctionCondition(this.GameplayId),
            a = this.GetLockState();
        return {
            ShowLockPanel: a,
            ShowButton: !a,
            LockClickFunc: this.XBf,
            LockTxtId: 0 < e.OpenConditionId ? LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(e.OpenConditionId) ?? "" : "",
            ButtonTxtId: this.GetGameplayConfig().UnlockButtonText
        }
    }
}
exports.RegionalTerminalFunctionData = RegionalTerminalFunctionData;
//# sourceMappingURL=RegionalTerminalFunctionData.js.map