"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaknessBreakItem = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class WeaknessBreakItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.sye = !1, this.SLm = void 0, this.TLm = () => {
            this.SLm = void 0, this.sye = !1, this.Hide()
        }
    }
    async InitializeAsync(e) {
        await this.CreateByResourceIdAsync("UiItem_FightJumpWords", e)
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Play() {
        this.sye || (this.sye = !0, this.Show())
    }
    OnAfterShow() {
        this.SPe?.PlayLevelSequenceByName("Start"), this.wLm(), this.SLm = TimerSystem_1.TimerSystem.Delay(this.TLm, 2e3)
    }
    wLm() {
        this.SLm && (TimerSystem_1.TimerSystem.Remove(this.SLm), this.SLm = void 0)
    }
    OnBeforeHide() {
        this.SPe?.StopPlayingSequence(), this.sye = !1, this.wLm()
    }
}
exports.WeaknessBreakItem = WeaknessBreakItem;
//# sourceMappingURL=WeaknessBreakItem.js.map