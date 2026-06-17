"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayLeftMsgView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil");
class DropCatchGameplayLeftMsgView extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.TDe = void 0, this.ActiveCallback = void 0, this.A4_ =
        e => {
            "Close" === e && this.Hide()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UISprite]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.$pt.BindOnEndSequenceEvent(this
                .A4_), this.GetItem(1)
            ?.SetUIActive(!1), this.GetItem(2)
            ?.SetUIActive(!1)
    }
    OnBeforeShow() {
        var e = this.OpenParam;
        switch (e.Type) {
            case "Gameplay":
                this.GetItem(1)
                    ?.SetUIActive(!0), this.GetItem(2)
                    ?.SetUIActive(!1);
                break;
            case "DropItem":
                this.GetItem(1)
                    ?.SetUIActive(!1), this.GetItem(2)
                    ?.SetUIActive(!0)
        }
        LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), e.TextId), StringUtils_1.StringUtils.IsEmpty(e
            .Icon) || this.TrySetSpriteByPath(e.Icon, this.GetSprite(3), !0)
    }
    OnAfterShow() {
        this.$pt?.IsSequenceInPlaying("Start") ? this.$pt?.ReplaySequence("Start") : (this.$pt
                ?.StopSequenceByKey("Close"), this.$pt?.PlaySequence("Start")), this.ActiveCallback?.(!0), this
            .jm();
        var e = this.OpenParam;
        e.Duration && (this.TDe = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.$pt?.PlaySequence("Close")
        }, e.Duration * TimeUtil_1.TimeUtil.InverseMillisecond))
    }
    jm() {
        TimerSystem_1.GameplayTimerSystem.Has(this.TDe) && TimerSystem_1.GameplayTimerSystem.Remove(this.TDe),
            this.TDe = void 0
    }
    OnAfterHide() {
        this.ActiveCallback?.(!1)
    }
    OnBeforeDestroy() {
        this.jm()
    }
}
exports.DropCatchGameplayLeftMsgView = DropCatchGameplayLeftMsgView;
//# sourceMappingURL=DropCatchGameplayMsgView.js.map
