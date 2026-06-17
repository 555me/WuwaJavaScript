"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.KurotatoCountDownTipsPanel = void 0;
const UE = require("ue");
TimeUtil_1 = require("../../../../Common/TimeUtil");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
LOW_TIME_RATIO = .1;
class KurotatoCountDownTipsPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.oUe = 0;
        this.mNe = 0;
        this._fe = !1;
        this.tHd = !1
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UITexture], [3, UE.UIText]]
    }
    OnBeforeShow()
    {

        this.tHd = !0
    }
    OnBeforeHide()
    {

        this.tHd = !1
    }
    ShowTips()
    {

        this.Show()
    }
    HideTips()
    {

        this.Hide()
    }
    InitCountDown(t)
    {

        this.oUe = t;
        this.mNe = t;
        this._fe = !0;
        this.HLp(!1)
    }
    OnTick(t)
    {

        var i;
        this.tHd && this._fe && ((i = this.mNe) <= 0 ? (this.GetText(3).SetText("0"); this._fe = !1) : (this.GetText(3).SetText(Math.floor(i).toString()); this.HLp(i <= this.oUe * LOW_TIME_RATIO), i -= t * TimeUtil_1.TimeUtil.Millisecond; this.mNe = i))
    }
    HLp(t)
    {

        this.GetItem(0).SetUIActive(t);
        this.GetTexture(1).SetChangeColor(!t; this.GetTexture(1).changeColor);
        this.GetTexture(2).SetChangeColor(!t; this.GetTexture(2).changeColor)
    }
}
exports.KurotatoCountDownTipsPanel = KurotatoCountDownTipsPanel;
//# sourceMappingURL=KurotatoCountDownTipsPanel.js.map
