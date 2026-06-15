"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoResidentWaveTipsPanel = void 0;
const UE = require("ue"),
    IQuest_1 = require("../../../../../UniverseEditor/Interface/IQuest"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoResidentWaveTipsPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Ldm = () => {
            var e = ModelManager_1.ModelManager.KurotatoModel,
                i = e.GetIsEndlessWave(),
                i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i ? "SurvivorsCombat_EndlessMode" : "SurvivorsCombat_WavePeriod"), i ? this.GetText(0).SetUIActive(!1) : (this.GetText(0).SetUIActive(!0), this.GetText(0).SetText(e.BattleData.GetBatch() + "/" + e.BattleData.GetMaxBatch())), e.GetCurLevelId());
            const s = e.BattleData.GetBatch();
            e = (ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveByLevelId(i) ?? []).find(e => e.Wave === s), i = !!e && 1 === e.WaveType;
            this.GetItem(4).SetUIActive(i)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(2).SetUIActive(!1)
    }
    OnBeforeShow() {
        ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Batch, this.Ldm), ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.AddTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.MaxBatch, this.Ldm), this.Ldm()
    }
    OnBeforeHide() {
        ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.RemoveTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.Batch, this.Ldm), ModelManager_1.ModelManager.KurotatoModel.BattleData.BehaviorDelegate.RemoveTreeVarUpdateDelegate(IQuest_1.EKurotatoSystemVarType.MaxBatch, this.Ldm)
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