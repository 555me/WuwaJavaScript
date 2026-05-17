"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoResidentWaveTipsPanel = void 0;
const UE = require("ue"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoResidentWaveTipsPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Ldm = () => {
            var e = ModelManager_1.ModelManager.KurotatoModel,
                i = e.GetIsEndlessWave();
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i ? "SurvivorsCombat_EndlessMode" : "SurvivorsCombat_WavePeriod"), i ? this.GetText(0).SetUIActive(!1) : (this.GetText(0).SetUIActive(!0), this.GetText(0).SetText(e.BattleData.GetBatch() + "/" + e.BattleData.GetMaxBatch()))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(2).SetUIActive(!1)
    }
    OnBeforeShow() {
        ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Batch, this.Ldm), this.Ldm()
    }
    OnBeforeHide() {
        ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.RemoveTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Batch, this.Ldm)
    }
    ShowTips() {
        this.Show()
    }
    HideTips() {
        this.Hide()
    }
}
exports.KurotatoResidentWaveTipsPanel = KurotatoResidentWaveTipsPanel;
//# sourceMappingURL=KurotatoResidentWaveTipsPanel.js.map