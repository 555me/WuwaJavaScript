"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpringManorAtmosphereLevelUpView = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    SpringManorDefine_1 = require("../../SpringManorDefine"),
    BAR_ANIM_TIME = 750;
class SpringManorAtmosphereLevelUpView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PAt = 0, this.UQa = 0, this.VVg = 0, this.zVl = 0, this.HVg = 0, this.jVg = 0,
            this.$Vg = 0, this.WVg = 0, this.KVg = 0, this.QVg = 0, this.nJa = (t, i) => {
                "Max" === i ? this.GetText(2)
                    ?.ShowTextNew(SpringManorDefine_1.TEXT_ID_ATMOSPHERER_MAX) : "LevelChange" === i && this
                    .GetText(0)
                    ?.SetText(this.zVl.toString())
            }, this.$An = t => {
                "TipsChange" === t && this.o4l()
            }, this.TickHandle = void 0, this.RunBarAnim = !1, this.RunBarAnimTime = 0, this.StartValue = 0,
            this.TargetValue = 0, this.EndValue = 0, this.BarAnimPromise = new CustomPromise_1.CustomPromise,
            this.Refresh = t => {
                this.RunBarAnim && (this.RunBarAnimTime += t, t = MathUtils_1.MathUtils.Lerp(this.StartValue,
                        this.TargetValue, this.RunBarAnimTime / BAR_ANIM_TIME), this.n4l(t, this.EndValue),
                    this.RunBarAnimTime >= BAR_ANIM_TIME) && this.s4l()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISprite],
            [2, UE.UIText]
        ]
    }
    OnStart() {
        var t = this.OpenParam,
            t = (this.UQa = t.OldLevel, this.zVl = t.NewLevel, this.VVg = t.OldAtmosphere, this.HVg = t
                .NewAtmosphere, this.jVg = t.MaxAtmosphere, ConfigManager_1.ConfigManager.SpringManorConfig),
            i = t.GetLevelConfigById(this.UQa),
            i = (this.$Vg = i.AtmosphereNeed, this.WVg = i.AtmosphereNext, t.GetLevelConfigById(this.zVl)),
            t = (this.KVg = i.AtmosphereNeed, this.QVg = i.AtmosphereNext, this.zVl > this.UQa);
        this.PAt = t ? 1 : 0, (this.GetText(0)
                ?.GetOwner())
            .OnSequencePlayEvent.Bind(this.nJa), (this.GetText(2)
                ?.GetOwner())
            .OnSequencePlayEvent.Bind(this.nJa)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    OnBeforeShow() {
        switch (this.TickHandle = TimerSystem_1.GameplayTimerSystem.Forever(this.Refresh, TimerSystem_1
                .MIN_TIME), this.n4l(0, 1), this.eCo(this.UQa), this.a4l(this.HVg, this.jVg), this.PAt) {
            case 1:
            case 0:
                this.n4l(this.VVg - this.$Vg, this.WVg)
        }
    }
    OnAfterShow() {
        switch (this.PAt) {
            case 1:
                this.l4l();
                break;
            case 0:
                this._4l()
        }
    }
    OnBeforeDestroy() {
        this.S0t()
    }
    async _4l() {
        var t = this.HVg >= this.jVg;
        await this.c4l(this.VVg - this.KVg, this.HVg - this.KVg, this.QVg), t && await this.UiViewSequence
            .PlaySequenceAsync("Full", new CustomPromise_1.CustomPromise), this.CloseMe()
    }
    async l4l() {
        await this.c4l(this.VVg - this.$Vg, this.WVg, this.WVg), this.UiViewSequence.PlaySequence("LevelUp"),
            this.n4l(0, this.QVg), await this.c4l(0, this.HVg - this.KVg, this.QVg), this.HVg >= this.jVg &&
            await this.UiViewSequence.PlaySequenceAsync("Full", new CustomPromise_1.CustomPromise), this
            .CloseMe()
    }
    async c4l(t, i, s) {
        this.StartValue = t, this.TargetValue = Math.min(i, s), this.EndValue = s, this.RunBarAnim = !0, this
            .RunBarAnimTime = 0, this.BarAnimPromise.SetResult(), this.BarAnimPromise = new CustomPromise_1
            .CustomPromise, await this.BarAnimPromise.Promise
    }
    s4l() {
        this.RunBarAnim = !1, this.BarAnimPromise.SetResult()
    }
    S0t() {
        this.TickHandle && (TimerSystem_1.GameplayTimerSystem.Remove(this.TickHandle), this.TickHandle = void 0)
    }
    n4l(t, i) {
        t = MathUtils_1.MathUtils.Clamp(t / i, 0, 1);
        this.GetSprite(1)
            .SetFillAmount(t)
    }
    h4l(t) {
        this.GetText(2)
            .SetUIActive(t)
    }
    a4l(t, i) {
        this.GetText(2)
            ?.SetText(t + "/" + i)
    }
    o4l() {
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), "MapTravelLevelCanUp_Text"), this.h4l(!0)
    }
    eCo(t) {
        this.GetText(0)
            .SetText(t.toString())
    }
}
exports.SpringManorAtmosphereLevelUpView = SpringManorAtmosphereLevelUpView;
//# sourceMappingURL=SpringManorAtmosphereLevelUpView.js.map
