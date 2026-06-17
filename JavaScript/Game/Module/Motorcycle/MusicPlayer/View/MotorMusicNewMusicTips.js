"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.MotorMusicNewMusicTips = void 0;
const UE = require("ue");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
UiViewBase_1 = require("../../../../Ui/Base/UiViewBase");
UiManager_1 = require("../../../../Ui/UiManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
class MotorMusicNewMusicTips extends UiViewBase_1.UiViewBase
{

    constructor()
    {

        super(...arguments);
        this.ACf = [];
        this._at = void 0;
        this.DCf = () =>
        {

            this.CloseMe();
            this._at = void 0
        };
        this.eTt = () =>
        {

            this.CloseMe(), UiManager_1.UiManager.OpenView("PhonographNewMusicView",
            {

                UnlockMusicList: this.ACf
            })
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText]];
        this.BtnBindInfo = [[0;
this.eTt]]
    }
    async OnBeforeStartAsync()
    {

        this.ACf = this.OpenParam, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "MotorMusicTips07"; this.ACf.length);
        this._at = TimerSystem_1.TimerSystem.Delay(this.DCf, ConfigManager_1.ConfigManager.MotorMusicPlayerConfig.GetMusicUnlockTipTime())
    }
    OnBeforeDestroy()
    {

        this.jm()
    }
    jm()
    {

        this._at && (TimerSystem_1.TimerSystem.Remove(this._at); this._at = void 0)
    }
}
exports.MotorMusicNewMusicTips = MotorMusicNewMusicTips;
//# sourceMappingURL=MotorMusicNewMusicTips.js.map
