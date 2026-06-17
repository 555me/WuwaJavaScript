"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackMarksIconItem = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer"),
    QuickHackDefine_1 = require("../../QuickHackDefine");
class QuickHackMarksIconItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.$Pe = void 0, this.MCt = 0, this.Uxe = void 0, this.j3 =
            void 0, this.gL0 = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, this.cEo = i => {
                this.GetSprite(1)
                    .SetFillAmount(i), this.GetTexture(3)
                    .SetFillAmount(i)
            }, this.oFe = (i, e) => {
                this.Usi(i, e)
            }, this.I6p = () => {
                this.j3 = void 0, this.$pt?.StopSequenceByKey("Start", !1, !1), this.Uxe?.(this.MCt), this.Uxe =
                    void 0, this.$Pe = void 0
            }, this.zr0 = () => {
                this.fL0()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UISprite]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.fL0(), this.j3?.Remove(), this.j3 = void 0, this.Uxe = void 0, this.$Pe
            ?.UnRegisterOnProgressChange(), this.$Pe = void 0, this.$pt?.Clear(), this.$pt = void 0
    }
    GetMarkId() {
        return this.MCt
    }
    StartPerform(i, e) {
        this.$Pe = i, this.MCt = i.GetId();
        var t = i.GetIconPath(),
            s = !StringUtils_1.StringUtils.IsBlank(t);
        const r = this.GetTexture(2),
            h = this.GetTexture(3);
        this.$pt.PlaySequencePurely("Start"), this.uD0(!0), r.SetUIActive(!1), h.SetUIActive(!1), s && (this
                .SetTextureByPath(t, r, void 0, i => {
                    i && r.SetUIActive(!0)
                }), this.SetTextureByPath(t, h, void 0, i => {
                    i && h.SetUIActive(!0)
                })), this.Uxe = e, i.RegisterOnProgressChange(this.cEo), i.RegisterOnStateChange(this.oFe), this
            .Usi(void 0, i.GetCurrentState()), this.cEo(i.GetCurrentProgress())
    }
    Usi(i, e) {
        1 === e ? this.CL0() : (1 === i && (this.fL0(), AudioSystem_1.AudioSystem.PostEvent(QuickHackDefine_1
                .QUICK_HACK_AUDIO_COMMON_MARKS_FINISH)), 2 === e && void 0 !== this.$Pe?.GetOwner()
            ?.Entity?.GetComponent(370) && this.uD0(!1), 0 === e && (this.$Pe?.UnRegisterOnProgressChange(),
                this.$Pe?.UnRegisterOnStateChange(), this.j3 = TimerSystem_1.GameplayTimerSystem.Delay(this
                    .I6p, 100)))
    }
    CL0() {
        var i;
        this.gL0 === AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (i = AudioSystem_1.AudioSystem.PostEvent(
                QuickHackDefine_1.QUICK_HACK_AUDIO_COMMON_MARKS_LOOP)) !== AudioSystem_1
            .INVALID_AUDIO_EVENT_VALUE && (this.gL0 = i, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnQuickHackClose, this.zr0))
    }
    fL0() {
        this.gL0 !== AudioSystem_1.INVALID_AUDIO_EVENT_VALUE && (AudioSystem_1.AudioSystem.ExecuteAction(this
                .gL0, 0), this.gL0 = AudioSystem_1.INVALID_AUDIO_EVENT_VALUE, EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnQuickHackClose, this.zr0))
    }
    uD0(i) {
        var e = i ? QuickHackDefine_1.QUICK_HACK_MARK_RED_COLOR : QuickHackDefine_1.QUICK_HACK_MARK_BLUE_COLOR;
        this.GetTexture(2)
            .SetColor(UE.Color.FromHex(e)), this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig
                .GetResourcePath(i ? QuickHackDefine_1.QUICK_HACK_MARK_BACKGROUND_RED : QuickHackDefine_1
                    .QUICK_HACK_MARK_BACKGROUND_BLUE), this.GetSprite(4), !1), this.SetSpriteByPath(
                ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(i ? QuickHackDefine_1
                    .QUICK_HACK_MARK_PROGRESS_RED : QuickHackDefine_1.QUICK_HACK_MARK_PROGRESS_BLUE), this
                .GetSprite(1), !1)
    }
}
exports.QuickHackMarksIconItem = QuickHackMarksIconItem;
//# sourceMappingURL=QuickHackMarksIconItem.js.map
