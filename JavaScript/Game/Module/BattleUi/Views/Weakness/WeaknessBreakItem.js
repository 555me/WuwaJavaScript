"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.WeaknessBreakItem = void 0;
const TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class WeaknessBreakItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.SPe = void 0;
        this.sye = !1;
        this.$Lm = void 0;
        this.XLm = () =>
        {

            this.$Lm = void 0;
            this.sye = !1;
            this.Hide()
        }
    }
    async InitializeAsync(e)
    {

        await this.CreateByResourceIdAsync("UiItem_FightJumpWords", e)
    }
    OnStart()
    {

        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    Play()
    {

        this.sye || (this.sye = !0; this.Show())
    }
    OnAfterShow()
    {

        this.SPe?.PlayLevelSequenceByName("Start");
        this.JLm();
        this.$Lm = TimerSystem_1.TimerSystem.Delay(this.XLm, 2e3)
    }
    JLm()
    {

        this.$Lm && (TimerSystem_1.TimerSystem.Remove(this.$Lm); this.$Lm = void 0)
    }
    OnBeforeHide()
    {

        this.SPe?.StopPlayingSequence();
        this.sye = !1;
        this.JLm()
    }
}
exports.WeaknessBreakItem = WeaknessBreakItem;
//# sourceMappingURL=WeaknessBreakItem.js.map
