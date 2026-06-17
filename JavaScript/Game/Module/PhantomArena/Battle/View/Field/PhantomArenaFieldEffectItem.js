"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhantomArenaFieldEffectItem = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../Ui/Base/UiSequencePlayer");
LguiUtil_1 = require("../../../../Util/LguiUtil");
class PhantomArenaFieldEffectItem extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.Sequence = void 0;
        this.Nno = e =>
        {

            "Start" === e && this.SetActive(!1)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnStart()
    {

        this.Sequence = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.Sequence.BindOnEndSequenceEvent(this.Nno)
    }
    OnDestroy()
    {

        this.Sequence.Clear()
    }
    SetName(e)
    {

        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), e)
    }
    PlayStart()
    {

        this.SetActive(!0);
        this.Sequence.PlaySequencePurely("Start")
    }
}
exports.PhantomArenaFieldEffectItem = PhantomArenaFieldEffectItem;
//# sourceMappingURL=PhantomArenaFieldEffectItem.js.map
