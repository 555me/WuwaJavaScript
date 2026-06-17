"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksDialogBubble = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../Core/Audio/AudioSystem"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
class DrinksDialogBubble extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.EventHandle = 0, this.TimerDelay = void 0, this.LevelSequence = void 0, this
            .vxe = e => {
                "Close" === e && this.SetUiActive(!1)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.LevelSequence = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.LevelSequence
            .BindSequenceCloseEvent(this.vxe);
        var e = ModelManager_1.ModelManager.DrinksModel.GetRoleId();
        this.SetRoleIcon("", this.GetTexture(0), e), this.SetUiActive(!1)
    }
    ActivateBubble(e, i) {
        this.SetUiActive(!0), this.LevelSequence.IsPlayingSequence("Close") && this.LevelSequence
            ?.StopSequenceByKey("Close"), this.LevelSequence?.PlayOrReplaySequenceByName("Start"), this.GetItem(
                2)
            ?.SetUIActive(i);
        i = ConfigManager_1.ConfigManager.DrinksConfig.GetDialog(e);
        this.GetText(1)
            ?.ShowTextNew(e), 0 !== this.EventHandle && AudioSystem_1.AudioSystem.ExecuteAction(this
                .EventHandle, 0), this.EventHandle = AudioSystem_1.AudioSystem.PostEvent(i.AudioEvent), this
            .TimerDelay && TimerSystem_1.TimerSystem.Remove(this.TimerDelay), this.TimerDelay = TimerSystem_1
            .TimerSystem.Delay(() => {
                this.LevelSequence.IsPlayingSequence("Start") && this.LevelSequence?.StopSequenceByKey(
                        "Start"), this.LevelSequence?.PlayOrReplaySequenceByName("Close"), this.TimerDelay =
                    void 0
            }, i.Delay)
    }
    DeactivateBubble(e = 0) {
        0 !== this.EventHandle && AudioSystem_1.AudioSystem.ExecuteAction(this.EventHandle, 0), this
            .EventHandle = 0, this.TimerDelay && (TimerSystem_1.TimerSystem.Remove(this.TimerDelay), this
                .TimerDelay = void 0), this.IsUiActiveInHierarchy() && (this.LevelSequence.IsPlayingSequence(
                    "Start") && this.LevelSequence?.StopSequenceByKey("Start"), this.LevelSequence
                .IsPlayingSequence("Close") && this.LevelSequence?.StopSequenceByKey("Close"), this.SetUiActive(
                    !1))
    }
}
exports.DrinksDialogBubble = DrinksDialogBubble;
//# sourceMappingURL=DrinksDialogBubble.js.map
