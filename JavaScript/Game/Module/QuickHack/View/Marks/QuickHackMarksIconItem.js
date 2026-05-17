"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackMarksIconItem = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
class QuickHackMarksIconItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this.$Pe = void 0, this.MCt = 0, this.Uxe = void 0, this.j3 = void 0, this.cEo = (i, t) => {
            this.GetSprite(1).SetFillAmount(i), t && (this.$Pe?.UnRegisterOnProgressChange(), this.j3 = TimerSystem_1.GameplayTimerSystem.Delay(this.UFp, 100))
        }, this.UFp = () => {
            this.j3 = void 0, this.$pt?.StopSequenceByKey("Start", !1, !1), this.Uxe?.(this.MCt), this.Uxe = void 0, this.$Pe = void 0
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UITexture]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.j3?.Remove(), this.j3 = void 0, this.Uxe = void 0, this.$Pe?.UnRegisterOnProgressChange(), this.$Pe = void 0, this.$pt?.Clear(), this.$pt = void 0
    }
    GetMarkId() {
        return this.MCt
    }
    StartPerform(i, t) {
        this.$Pe = i, this.MCt = i.GetId();
        var s = i.GetIconPath(),
            e = !StringUtils_1.StringUtils.IsBlank(s),
            r = this.GetTexture(2);
        this.$pt.PlaySequencePurely("Start"), r.SetUIActive(e), e && this.SetTextureByPath(s, r), this.Uxe = t, i.RegisterOnProgressChange(this.cEo), this.cEo(i.GetCurrentProgress(), i.IsFinish())
    }
}
exports.QuickHackMarksIconItem = QuickHackMarksIconItem;
//# sourceMappingURL=QuickHackMarksIconItem.js.map