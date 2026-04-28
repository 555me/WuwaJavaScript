"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmGameRoleInfoPanel = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RhythmGameController_1 = require("./RhythmGameController"),
    RHYTHM_GAME_ROLE_FEVER_AUDIO_DELAY_TIME = 4e3;
class RhythmGameRoleInfoPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.e4C = StringUtils_1.EMPTY_STRING, this.y8C = 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIText]
        ]
    }
    OnBeforeShow() {
        var e = this.OpenParam;
        void 0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 58, "RhythmGameRoleInfoPanel OpenParam is undefined") : (this.y8C = e, (e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmRoleById(e)) && (this.e4C = e.RoleSkillMusic, this.SetTextureShowUntilLoaded(e.RoleHeadTexture2, this.GetTexture(0)), this.GetItem(1).SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e.RoleSkillText)))
    }
    OnAfterShow() {
        this.RootItem?.SetUIActive(0 !== this.y8C)
    }
    ShowRoleFeverInfo() {
        this.GetItem(1).SetUIActive(!0), this.e4C !== StringUtils_1.EMPTY_STRING && RhythmGameController_1.RhythmGameController.PlayRoleFeverAudio(this.e4C), RhythmGameController_1.RhythmGameController.RhythmGameTimerSystem?.Delay(() => {
            this.GetItem(1).SetUIActive(!1)
        }, RHYTHM_GAME_ROLE_FEVER_AUDIO_DELAY_TIME)
    }
}
exports.RhythmGameRoleInfoPanel = RhythmGameRoleInfoPanel;
//# sourceMappingURL=RhythmGameRoleInfoPanel.js.map