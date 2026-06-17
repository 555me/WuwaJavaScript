"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoWaveTipsPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../../Util/LguiUtil");
class KurotatoWaveTipsPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Ltv = void 0;
        this.Hea = void 0;
        this.nhv = void 0;
        this.yct = e =>
        {
            "StartSuccess" !== e && "StartFail" !== e || this.nhv?.()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UITexture], [2, UE.UITexture]]
    }
    OnStart()
    {
        this.Ltv = this.GetText(0);
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem());
        this.Hea.BindSequenceCloseEvent(this.yct)
    }
    SetFinishCb(e)
    {
        this.nhv = e
    }
    PlaySuccess(e)
    {
        this.SetUiActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.Ltv, e);
        this.Hea.PlayOrReplaySequenceByName("StartSuccess")
    }
    PlayFail(e)
    {
        this.SetUiActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.Ltv, e);
        this.Hea.PlayOrReplaySequenceByName("StartFail")
    }
}
exports.KurotatoWaveTipsPanel = KurotatoWaveTipsPanel;
//# sourceMappingURL=KurotatoWaveTipsPanel.js.map
