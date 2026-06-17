"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.ArtemisQteClickTipsItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class ArtemisQteClickTipsItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.SPe = void 0;
        this.InProgressType = 0;
        this.yct = e =>
        {

            let i = 0;
            switch (e)
            {

                case "Fail":
                    i = 1;
                    break;
                case "QteSuccess":
                    i = 2;
                    break;
                case "Success":
                    i = 0
            }
            i === this.InProgressType && this.SetActive(!1)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {

        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.SPe.BindSequenceCloseEvent(this.yct)
    }
    OnBeforeHide()
    {

        this.InProgressType = 0
    }
    OnBeforeDestroy()
    {

        this.SPe?.Clear();
        this.SPe = void 0
    }
    Gti(e)
    {

        this.SPe.GetCurrentSequence() === e ? this.SPe.ReplaySequenceByKey(e) : (this.SPe.StopPlayingSequence(!1, !0); this.SPe.PlayLevelSequenceByName(e, !1));
        this.SetActive(!0)
    }
    ShowTip(e)
    {

        let i = "Success";
        switch (e)
        {

            case 0:
                return;
            case 1:
                this.Wt_();
                i = "Fail";
                break;
            case 2:
                this.Qt_();
                i = "QteSuccess"
        }
        this.InProgressType = e;
        this.Gti(i)
    }
    Wt_()
    {

        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "Activity_ArtemisChatFixTips_Miss")
    }
    Qt_()
    {

        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "Activity_ArtemisChatFixTips_Perfect")
    }
}
exports.ArtemisQteClickTipsItem = ArtemisQteClickTipsItem;
//# sourceMappingURL=ArtemisQteClickTipsItem.js.map
