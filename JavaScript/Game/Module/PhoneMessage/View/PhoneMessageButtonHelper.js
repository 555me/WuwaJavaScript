"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PhoneMessageButtonHelper = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class PhoneMessageButtonHelper
{

    constructor(i, t, e, h, s, n, o, a, r)
    {

        this.xTt = i;
        this.Lrc = t;
        this.rGi = e;
        this.Wug = h;
        this.Qug = s;
        this.Kug = n;
        this.Pfg = o;
        this.vgg = a;
        this.Xug = r;
        this.SPe = void 0;
        this.Q_g = 1;
        this.K_g = 1;
        this.X_g = void 0;
        this.Y_g = void 0;
        this.JTt = i =>
        {

            if ("Phone_Circle_In" === i)
            {

                if (!this.jhg()) return void this.HideHeadIcon();
                this.PopShowHeadIcon()
            }
            if ("Phone_Icon_Out" === i)
            {

                if (!this.jhg()) return void this.HideHeadIcon();
                this.PopShowHeadIcon()
            }
            "Phone_Icon_In" === i && (this.jhg() ? this.Kzf("Phone_Icon_Out") : this.Ocf())
        };
        this.Wpu = (i, t) =>
        {

            "Phone_Circle_Switch" === t && this.PopShowHeadIcon()
        }
    }
    Init()
    {

        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.xTt);
        this.SPe.BindSequenceCloseEvent(this.JTt);
        this.Lrc.OnSequencePlayEvent.Bind(this.Wpu);
        this.Q_g = this.rGi.GetAlpha();
        this.X_g = this.rGi.GetRelativeTransform().GetScale3D();
        this.K_g = this.Wug.GetAlpha();
        this.Y_g = this.Wug.GetRelativeTransform().GetScale3D()
    }
    OnShowBattleChildView()
    {

        "Phone_Icon_Out" !== this.SPe?.GetCurrentSequence() && (0 === ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead ? this.jhg() ? this.PopShowHeadIcon() : (this.SPe?.StopCurrentSequence(); this.Qug.SetUIActive(!1); this.Wug.SetUIActive(!0); this.Ocf()) : this.SPe?.ResumeSequence())
    }
    OnHideBattleChildView()
    {

        this.SPe?.PauseSequence()
    }
    Clear()
    {

        this.SPe?.Clear();
        this.SPe = void 0
    }
    CheckAndPlayPhoneSequence()
    {

        void 0 === this.SPe?.GetCurrentSequence() && this.jhg() && this.Kzf("Phone_Icon_Out")
    }
    PopShowHeadIcon()
    {

        var i, t;
        this.jhg() && (t = (i = ModelManager_1.ModelManager.PhoneMsgModel).CurrentToBeNotifiedMsgInSmallHeadQueue.shift(); i.CurrentShowingMsgIdInSmallHead = t; this.ygg(t))
    }
    ygg(i)
    {

        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(i);
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(i.WhichChat).IconSmall;
        this.Qug.SetUIActive(!0);
        this.Pfg.SetUIActive(!0);
        this.Xug(i; this.Kug);
        this.Kzf("Phone_Circle_In")
    }
    HideHeadIcon()
    {

        this.Kzf("Phone_Icon_In");
        this.Pfg.SetUIActive(!1);
        ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead = 0
    }
    Ocf()
    {

        this.Wug.SetUIActive(!0);
        this.Qug.SetUIActive(!1);
        this.vgg.SetUIActive(!1);
        this.rGi.SetAlpha(this.Q_g);
        this.X_g && this.rGi.SetUIItemScale(this.X_g);
        this.Wug.SetAlpha(this.K_g);
        this.Y_g && this.Wug.SetUIItemScale(this.Y_g)
    }
    Kzf(i)
    {

        this.SPe?.CheckSeqActorIsUnStopped(i) ? this.SPe?.ReplaySequenceByKey(i) : this.SPe?.PlaySequencePurely(i, !1, void 0, void 0, void 0)
    }
    jhg()
    {

        return 0 < ModelManager_1.ModelManager.PhoneMsgModel.CurrentToBeNotifiedMsgInSmallHeadQueue.length
    }
}
exports.PhoneMessageButtonHelper = PhoneMessageButtonHelper;
//# sourceMappingURL=PhoneMessageButtonHelper.js.map
