"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhoneSystemCharm = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase");
class PhoneSystemCharm extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.emM = 0;
        this._ii = 0;
        this.yXu = () =>
        {
            var t;
            i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.emM);
            s = this.GetSpine(0);
            i && s?.IsValid() && 0 !== i.SpineAnimTouch.length && (t = Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, i.SpineAnimTouch.length)); i = i.SpineAnimTouch[t]) && (this._ii = 2; s.SetAnimation(0, i, !1))
        };
        this.zZS = t =>
        {
            var i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.emM);
            i && (0 === this._ii && MathUtils_1.MathUtils.GetRandomRange(0, 1) < i.SpineProbability ? this.oFM() : this.nFM())
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.SpineSkeletonAnimationComponent], [1, UE.UIButtonComponent]];
        this.BtnBindInfo = [[1;
this.yXu]]
    }
    Play(t)
    {
        this.emM = t;
        t = this.GetSpine(0);
        t?.IsValid() && (t.AnimationComplete.Clear(), t.AnimationComplete.Add(this.zZS); this.nFM())
    }
    nFM()
    {
        var t = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.emM);
        i = this.GetSpine(0);
        t && i?.IsValid() && t.SpineAnimIdle && (this._ii = 0; i.SetAnimation(0, t.SpineAnimIdle, !1))
    }
    oFM()
    {
        var t;
        i = ConfigManager_1.ConfigManager.PhoneMsgConfig.GetChatCharmConfig(this.emM);
        s = this.GetSpine(0);
        i && s?.IsValid() && (0 !== i.SpineAnimStandby.length && (t = Math.floor(MathUtils_1.MathUtils.GetRandomRange(0, i.SpineAnimStandby.length)); i = i.SpineAnimStandby[t]) ? (this._ii = 1; s.SetAnimation(0, i, !1)) : this.nFM())
    }
    TriggerInteract()
    {
        this.yXu()
    }
    OnBeforeDestroy()
    {
        this.GetSpine(0)?.AnimationComplete.Clear()
    }
}
exports.PhoneSystemCharm = PhoneSystemCharm;
//# sourceMappingURL=PhoneSystemCharm.js.map
