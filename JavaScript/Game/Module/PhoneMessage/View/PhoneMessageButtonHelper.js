"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhoneMessageButtonHelper = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class PhoneMessageButtonHelper {
    constructor(i, t, e, h, s, n, o, a, r) {
        this.xTt = i, this.Lrc = t, this.rGi = e, this.lYf = h, this._Yf = s, this.uYf = n, this.zYf = o, this.Bzf = a, this.cYf = r, this.SPe = void 0, this.UXf = 1, this.xXf = 1, this.BXf = void 0, this.kXf = void 0, this.JTt = i => {
            if ("Phone_Circle_In" === i) {
                if (!this.dKf()) return void this.HideHeadIcon();
                this.PopShowHeadIcon()
            }
            if ("Phone_Icon_Out" === i) {
                if (!this.dKf()) return void this.HideHeadIcon();
                this.PopShowHeadIcon()
            }
            "Phone_Icon_In" === i && (this.dKf() ? this.P6f("Phone_Icon_Out") : this.u_f())
        }, this.Wpu = (i, t) => {
            "Phone_Circle_Switch" === t && this.PopShowHeadIcon()
        }
    }
    Init() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.xTt), this.SPe.BindSequenceCloseEvent(this.JTt), this.Lrc.OnSequencePlayEvent.Bind(this.Wpu), this.UXf = this.rGi.GetAlpha(), this.BXf = this.rGi.GetRelativeTransform().GetScale3D(), this.xXf = this.lYf.GetAlpha(), this.kXf = this.lYf.GetRelativeTransform().GetScale3D()
    }
    OnShowBattleChildView() {
        "Phone_Icon_Out" !== this.SPe?.GetCurrentSequence() && (0 === ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead ? this.dKf() ? this.PopShowHeadIcon() : (this.SPe?.StopCurrentSequence(), this._Yf.SetUIActive(!1), this.lYf.SetUIActive(!0), this.u_f()) : this.SPe?.ResumeSequence())
    }
    OnHideBattleChildView() {
        this.SPe?.PauseSequence()
    }
    Clear() {
        this.SPe?.Clear(), this.SPe = void 0
    }
    CheckAndPlayPhoneSequence() {
        void 0 === this.SPe?.GetCurrentSequence() && this.dKf() && this.P6f("Phone_Icon_Out")
    }
    PopShowHeadIcon() {
        var i, t;
        this.dKf() && (t = (i = ModelManager_1.ModelManager.PhoneMsgModel).CurrentToBeNotifiedMsgInSmallHeadQueue.shift(), i.CurrentShowingMsgIdInSmallHead = t, this.kzf(t))
    }
    kzf(i) {
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetPhoneMsgConfig(i), i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatPartnerConfig(i.WhichChat).IconSmall;
        this._Yf.SetUIActive(!0), this.zYf.SetUIActive(!0), this.cYf(i, this.uYf), this.P6f("Phone_Circle_In")
    }
    HideHeadIcon() {
        this.P6f("Phone_Icon_In"), this.zYf.SetUIActive(!1), ModelManager_1.ModelManager.PhoneMsgModel.CurrentShowingMsgIdInSmallHead = 0
    }
    u_f() {
        this.lYf.SetUIActive(!0), this._Yf.SetUIActive(!1), this.Bzf.SetUIActive(!1), this.rGi.SetAlpha(this.UXf), this.BXf && this.rGi.SetUIItemScale(this.BXf), this.lYf.SetAlpha(this.xXf), this.kXf && this.lYf.SetUIItemScale(this.kXf)
    }
    P6f(i) {
        this.SPe?.CheckSeqActorIsUnStopped(i) ? this.SPe?.ReplaySequenceByKey(i) : this.SPe?.PlaySequencePurely(i, !1, void 0, void 0, void 0)
    }
    dKf() {
        return 0 < ModelManager_1.ModelManager.PhoneMsgModel.CurrentToBeNotifiedMsgInSmallHeadQueue.length
    }
}
exports.PhoneMessageButtonHelper = PhoneMessageButtonHelper;
//# sourceMappingURL=PhoneMessageButtonHelper.js.map