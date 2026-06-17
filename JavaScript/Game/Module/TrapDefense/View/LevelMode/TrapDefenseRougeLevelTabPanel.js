"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseRougeLevelTabPanel = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager");
TrapDefenseLevelTabPanel_1 = require("./TrapDefenseLevelTabPanel");
class TrapDefenseRougeLevelTabPanel extends TrapDefenseLevelTabPanel_1.TrapDefenseLevelTabPanel
{

    constructor()
    {

        super(...arguments);
        this.ModeData = ModelManager_1.ModelManager.TrapDefenseModel.RougeModeData
    }
    OnStart()
    {

        this.PanelDifficultyChange.SetActive(!1)
    }
    UpdateModeData()
    {

        this.UpdateLevelDataList(this.ModeData.LevelDataList);
        this.UpdateBdSumProgress()
    }
}
exports.TrapDefenseRougeLevelTabPanel = TrapDefenseRougeLevelTabPanel;
//# sourceMappingURL=TrapDefenseRougeLevelTabPanel.js.map
