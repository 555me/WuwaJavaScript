"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.AstrologyPointView = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
class AstrologyPointView extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.$pt = void 0;
        this.Rad = void 0;
        this.xzu = void 0;
        this.bad = void 0;
        this.Dzu = 0;
        this.dce = !1;
        this.Hhm = !1;
        this.Nno = t =>
        {

            "Close" === t ? this.SetActive(!1) : "Start2" === t && this.Prr()
        };
        this.Uzu = () =>
        {

            this.bad && this.bad() && (this.Rad?.(); this.Hhm = !0; this.$pt.PlaySequencePurely("Start2"))
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Uzu]]
    }
    OnStart()
    {

        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.$pt.BindOnEndSequenceEvent(this.Nno)
    }
    OnBeforeHide()
    {

        this.Prr()
    }
    OnBeforeDestroy()
    {

        this.Rad = void 0;
        this.xzu = void 0;
        this.Dzu = 0;
        this.$pt?.Clear();
        this.$pt = void 0
    }
    Prr()
    {

        this.Hhm && (this.Hhm = !1; this.xzu?.(this.Dzu))
    }
    Init(t, i, s)
    {

        this.Rad = t;
        this.xzu = i;
        this.bad = s
    }
    BindPoint(t, i)
    {

        this.Dzu = t;
        this.GetItem(1).SetUIActive(!i);
        this.GetItem(2).SetUIActive(i)
    }
    SetPointActive(t)
    {

        t !== this.dce && (this.dce = t; this.$pt.StopPrevSequence(!1, !0), t ? (this.SetActive(!0); this.$pt.PlaySequencePurely("Start"); this.$pt.PlaySequencePurely("Loop")) : this.$pt.PlaySequencePurely("Close"))
    }
}
exports.AstrologyPointView = AstrologyPointView;
//# sourceMappingURL=AstrologyPointView.js.map
