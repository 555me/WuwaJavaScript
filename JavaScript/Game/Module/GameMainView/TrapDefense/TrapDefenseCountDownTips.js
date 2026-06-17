"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseCountDownTips = void 0;
const UE = require("ue");
TimeUtil_1 = require("../../../Common/TimeUtil");
UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer");
UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase");
class TrapDefenseCountDownTips extends UiTickViewBase_1.UiTickViewBase
{

    constructor()
    {

        super(...arguments);
        this.Data = void 0;
        this.nZ1 = 0;
        this.qzu = 0;
        this.vDe = !0;
        this.L0e = void 0;
        this.Cxo = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIArtText], [1, UE.UINiagara]]
    }
    OnStart()
    {

        this.Cxo = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.Data = this.OpenParam;
        this.nZ1 = this.Data.CountDownTime * TimeUtil_1.TimeUtil.InverseMillisecond;
        this.qzu = this.Data.CountDownTime;
        this.L0e = this.GetUiNiagara(1);
        this.w6e(this.qzu)
    }
    OnBeforeDestroy()
    {

        this.Cxo.Clear();
        var i = this.Data?.Callback;
        i && i()
    }
    OnTick(i)
    {

        this.vDe && (this.nZ1 -= i; this.nZ1 <= 0 ? (this.vDe = !1; this.CloseMe()) : 1 <= this.qzu - this.nZ1 / TimeUtil_1.TimeUtil.InverseMillisecond && (--this.qzu; this.w6e(this.qzu)))
    }
    w6e(i)
    {

        this.L0e.SetNiagaraVarInt("Number_Start Frame", i - 1);
        this.L0e.SetNiagaraVarInt("Number_End Frame", i);
        this.GetArtText(0)?.SetText(i.toString());
        this.Cxo.PlaySequencePurely("Change")
    }
}
exports.TrapDefenseCountDownTips = TrapDefenseCountDownTips;
//# sourceMappingURL=TrapDefenseCountDownTips.js.map
