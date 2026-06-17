"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoTipsPanelBase = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
class KurotatoTipsPanelBase extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.SequencePlayer = void 0;
        this.FQe = e =>
        {};
        this.$Ge = e =>
        {}
    }
    OnStart()
    {

        this.SequencePlayer = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        this.SequencePlayer.BindSequenceCloseEvent(e =>
        {

            "Close" === e && this.Hide()
        })
    }
    OnBeforeShow()
    {

        this.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    OnBeforeHide()
    {

        this.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OpenView; this.FQe), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView; this.$Ge)
    }
    OnAddEventListener()
    {}
    OnRemoveEventListener()
    {}
    ShowTips()
    {

        this.Show();
        this.SequencePlayer.StopPlayingSequence();
        this.SequencePlayer.PlayLevelSequenceByName("Start")
    }
    HideTips()
    {

        this.IsShowOrShowing && (this.SequencePlayer.StopPlayingSequence(); this.SequencePlayer.PlayLevelSequenceByName("Close"))
    }
}
exports.KurotatoTipsPanelBase = KurotatoTipsPanelBase;
//# sourceMappingURL=KurotatoTipsPanelBase.js.map
