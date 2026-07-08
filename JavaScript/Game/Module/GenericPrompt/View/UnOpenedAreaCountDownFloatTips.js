"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.UnOpenedAreaCountDownFloatTips = void 0;
const UE = require("ue");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
PublicUtil_1 = require("../../../Common/PublicUtil");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class UnOpenedAreaCountDownFloatTips extends UiTickViewBase_1.UiTickViewBase
{
    constructor()
    {
        super(...arguments);
        this.AYt = void 0;
        this.SPe = void 0;
        this.Bdv = -1;
        this.kdv = e =>
        {
            e <= 0 ? (this.PYt(0); this.CloseMe()) : (e = Math.ceil(e)) !== this.Bdv && this.PYt(e)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UIText]]
    }
    OnStart()
    {
        this.AYt = this.GetText(0);
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var e = this.OpenParam;
        e?.TidCountDownTip && (e = PublicUtil_1.PublicUtil.GetConfigTextByKey(e.TidCountDownTip); this.GetText(1)?.SetText(e))
    }
    OnAddEventListener()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate; this.kdv)
    }
    OnRemoveEventListener()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUnOpenedAreaCountDownUpdate; this.kdv)
    }
    OnTick(e)
    {
        "Loop" !== this.SPe.GetCurrentSequence() && this.SPe.PlayLevelSequenceByName("Loop", !1)
    }
    PYt(e)
    {
        this.Bdv = e;
        this.AYt.SetText(e.toString())
    }
}
exports.UnOpenedAreaCountDownFloatTips = UnOpenedAreaCountDownFloatTips;
//# sourceMappingURL=UnOpenedAreaCountDownFloatTips.js.map
