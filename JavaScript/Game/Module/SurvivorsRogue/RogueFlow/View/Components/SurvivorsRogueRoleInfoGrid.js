"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SurvivorsRogueRoleInfoGrid = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    SurvivorsRogueUiDefine_1 = require("../../../SurvivorsRogueUiDefine");
class SurvivorsRogueRoleInfoGrid extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.LevelSequencePlayer = void 0, this.kwd = () => {
            UiManager_1.UiManager.OpenView("SurvivorsTabMainView", {
                SkipTabType: 0
            })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIItem],
            [3, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.kwd]
        ]
    }
    OnStart() {
        this.LevelSequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .SetSelectOn(!1)
    }
    Refresh(e, i) {
        var r = ConfigManager_1.ConfigManager.SurvivorsRogueConfig.GetSurvivorsRole(e);
        r && (r = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(r.TrialRoleId)
            ?.GetRoleConfig()) && (this.SetRoleIcon(r.RoleHeadIconCircle, this.GetTexture(1), e), LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(3), SurvivorsRogueUiDefine_1.SURVIVORS_LV_KEY, i), this
            .GetText(3)
            .SetUIActive(!0))
    }
    SetSelectOn(e) {
        this.GetItem(2)
            .SetUIActive(e), e ? this.LevelSequencePlayer.PlayOrReplaySequenceByName("PreArm") : this
            .LevelSequencePlayer.StopSequenceByKey("PreArm", !1, !0)
    }
    SetLevelUp() {
        this.LevelSequencePlayer.StopSequenceByKey("PreArm", !1, !0), this.LevelSequencePlayer
            .PlayOrReplaySequenceByName("LevelUp")
    }
}
exports.SurvivorsRogueRoleInfoGrid = SurvivorsRogueRoleInfoGrid;
//# sourceMappingURL=SurvivorsRogueRoleInfoGrid.js.map
