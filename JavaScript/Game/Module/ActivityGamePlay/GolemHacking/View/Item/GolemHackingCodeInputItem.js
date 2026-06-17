"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingCodeInputItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../Core/Timer/TimerSystem"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    INTERVAL_TIME = 80;
class GolemHackingCodeInputItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.InputData = void 0, this.SequencePlayer = void 0, this.TimerHandle = void 0,
            this.OnBarAnimEnd = void 0, this.HJp = t => {
                "Success" !== t && "Fail" !== t || this.OnBarAnimEnd?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem]
        ]
    }
    OnStart() {
        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem()), this
            .SequencePlayer.BindSequenceCloseEvent(this.HJp)
    }
    Refresh(t, s, i) {
        var e = this.InputData?.State;
        this.InputData = t, this.TimerHandle && (this.TimerHandle.Valid() && TimerSystem_1.TimerSystem.Remove(
            this.TimerHandle), this.TimerHandle = void 0), this.PlayAnim(e), this.UpdateInfo()
    }
    PlayAnim(t) {
        var s;
        this.SequencePlayer?.IsPlayingSequence("Sle") && this.SequencePlayer?.StopSequenceByKey("Sle", !1, !0),
            this.SequencePlayer?.IsPlayingSequence("Reset") && this.SequencePlayer?.StopSequenceByKey("Reset", !
                1, !0), this.SequencePlayer?.IsPlayingSequence("Success") && this.SequencePlayer
            ?.StopSequenceByKey("Success", !1, !0), this.SequencePlayer?.IsPlayingSequence("Fail") && this
            .SequencePlayer?.StopSequenceByKey("Fail", !1, !0), 0 < this.InputData.AnimIndex ? 0 == (s =
                INTERVAL_TIME * (this.InputData.AnimIndex - 1)) ? this.SequencePlayer
            ?.PlayOrReplaySequenceByName(this.InputData.AnimName) : this.TimerHandle = TimerSystem_1.TimerSystem
            .Delay(() => {
                this.SequencePlayer?.PlayOrReplaySequenceByName(this.InputData.AnimName)
            }, s) : t && 1 === t && 2 === this.InputData.State && this.SequencePlayer
            ?.PlayOrReplaySequenceByName("Sle")
    }
    UpdateInfo() {
        var t = this.InputData.State;
        this.GetItem(0)
            ?.SetUIActive(0 === t), this.GetItem(3)
            ?.SetUIActive(1 === t), this.GetItem(1)
            ?.SetUIActive(2 === t), this.GetItem(5)
            ?.SetUIActive(3 === t), 0 !== t && 3 !== t && (2 === t ? this.GetText(2) : this.GetText(4))
            ?.SetText(this.InputData.Code)
    }
    EnterInputCode(t) {
        1 === this.InputData.State && this.GetText(4)
            ?.SetText(t)
    }
    ClearInputCode() {
        1 === this.InputData.State && this.GetText(4)
            ?.SetText("")
    }
}
exports.GolemHackingCodeInputItem = GolemHackingCodeInputItem;
//# sourceMappingURL=GolemHackingCodeInputItem.js.map
