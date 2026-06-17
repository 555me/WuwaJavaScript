"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.StepProgressBarController = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    IQuest_1 = require("../../../../../../UniverseEditor/Interface/IQuest"),
    LevelGamePlayUtils_1 = require("../../../../../LevelGamePlay/LevelGamePlayUtils"),
    LevelGeneralContextDefine_1 = require("../../../../../LevelGamePlay/LevelGeneralContextDefine"),
    LevelGeneralController_1 = require("../../../../../LevelGamePlay/LevelGeneralController"),
    TreeExpressAssistant_1 = require("../../../../GeneralLogicTree/ControllerAssistant/TreeExpressAssistant"),
    StepControllerBase_1 = require("./StepControllerBase");
class StepProgressBarController extends StepControllerBase_1.StepControllerBase {
    constructor(e) {
        super(), this.UiParent = e
    }
    get Enable() {
        return !0
    }
    OnTick(e) {
        if (this.Config && this.ShowData && 0 === this.ShowData.DataSource && 0 === this.Config.ShowSource) {
            var s = LevelGeneralContextDefine_1.GeneralLogicTreeContext.Create(this.ShowData.BtType, this
                    .ShowData.Id, this.ShowData.TreeConfigId),
                i = LevelGeneralController_1.LevelGeneralController.CheckConditionNew(this.Config
                    .ShowConditions, void 0, s);
            let t = void 0,
                r = void 0;
            if (r = void 0 !== this.Config.CurConditionTextIndex && this.Config.ConditionText && this.Config
                .ConditionText.length > this.Config.CurConditionTextIndex ? (t = this.Config.ConditionText[this
                    .Config.CurConditionTextIndex])
                .Condition : (t = this.Config, this.Config.ShowConditions), t.ProgressBar) {
                if (0 === t.ProgressBar.ProgressStyle) {
                    let e = void 0;
                    switch (t.ProgressBar.ProgressCalculate.VarLeft.Type) {
                        case IQuest_1.EProgressBarLeftType.UseCount:
                            e = TreeExpressAssistant_1.TreeExpressAssistant.GetQCount(this.ShowData.Id, this
                                .Config.QuestScheduleType);
                            break;
                        case IQuest_1.EProgressBarLeftType.UseVar:
                            var l = LevelGamePlayUtils_1.LevelGamePlayUtils.GetVarValue(t.ProgressBar
                                .ProgressCalculate.VarLeft.Var, LevelGeneralContextDefine_1
                                .GeneralLogicTreeContext.Create(this.ShowData.BtType, this.ShowData.Id, this
                                    .ShowData.TreeConfigId));
                            "number" == typeof l && (e = l);
                            break;
                        default:
                            return
                    }
                    var o = LevelGamePlayUtils_1.LevelGamePlayUtils.GetVarValue(t.ProgressBar.ProgressCalculate
                        .VarRight, s);
                    "number" != typeof o || void 0 === e || 0 === o ? Log_1.Log.CheckWarn() && Log_1.Log.Warn(
                        "BehaviorTree", 72, "任务节点标题进度条参数错误", ["left", e], ["right", o]) : (s =
                        LevelGeneralController_1.LevelGeneralController.CheckConditionNew(r, void 0, s),
                        this.Aku(i && s, e / o))
                }
            } else this.Aku(!1, 0)
        }
    }
    OnRegisterComponent() {
        super.OnRegisterComponent(), this.ComponentRegisterInfos = [
            [0, UE.UISliderComponent]
        ]
    }
    OnStart() {
        this.Aku(!1, 0)
    }
    Aku(e, t) {
        this.UiParent.IsUIActiveInHierarchy() !== e && this.UiParent.SetUIActive(e), this.GetActive() !== e && (
                this.SetActive(e), this.GetSlider(0)
                ?.SetActive(e)), e && this.GetSlider(0)
            ?.SetValue(t)
    }
}
exports.StepProgressBarController = StepProgressBarController;
//# sourceMappingURL=StepProgressBarController.js.map
