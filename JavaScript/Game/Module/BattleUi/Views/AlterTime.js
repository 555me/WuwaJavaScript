"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.AlterTime = void 0;
const UE = require("ue");
TimeUtil_1 = require("../../../Common/TimeUtil");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class AlterTime extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.TYe = void 0;
        this.Lrt = !1;
        this.Z$e = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText]]
    }
    OnBeforeDestroy()
    {
        this.TYe = void 0;
        this.Lrt = !1;
        this.Z$e = void 0
    }
    OnStart()
    {
        this.TYe = this.GetText(0);
        this.SetUiActive(this.Lrt);
        this.hRS()
    }
    SetVisible(t)
    {
        this.Lrt = t;
        this.SetUiActive(t)
    }
    SetCountdownText(t)
    {
        this.Z$e = t;
        this.hRS()
    }
    hRS()
    {
        if (this.TYe && void 0 !== this.Z$e)
        {
            var i = Math.floor(this.Z$e / TimeUtil_1.TimeUtil.InverseMillisecond);
            let t = String(this.Z$e % TimeUtil_1.TimeUtil.InverseMillisecond);
            t = t.substring(0, 2);
            this.TYe.SetText(i + ":" + t)
        }
    }
}
exports.AlterTime = AlterTime;
//# sourceMappingURL=AlterTime.js.map
