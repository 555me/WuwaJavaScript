"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MoraleLevelDecreaseView = void 0;
const UE = require("ue"),
    Stats_1 = require("../../../../../Core/Common/Stats"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    LEVEL_ANIM_DURATION = 500,
    LEVEL_ANIM_EXPIRED_TIME = 5e3;
class MoraleLevelDecreaseView extends UiTickViewBase_1.UiTickViewBase {
        constructor() {
            super(...arguments), this.RL1 = void 0, this.Ayu = 1, this.Pyu = 1, this.Wft = 1, this.hLu = 1, this
                .xyu = 0, this.dHl = !1, this.Uyu = !1, this.f$a = 0, this.Dyu = () => {
                    this.xyu < 0 ? this.dHl = !0 : this.svi()
                }, this.Byu = () => {
                    this.Uyu && 1 < ModelManager_1.ModelManager.MoraleBattleModel.GetMoraleIndomitableLevel() &&
                        UiManager_1.UiManager.OpenView("MoraleIndomitableLevelView")
                }, this.AMe = () => {
                    this.svi()
                }
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIArtText]
            ]
        }
        OnStart() {
            this.RL1 = this.GetArtText(0), this.Ayu = ModelManager_1.ModelManager.MoraleBattleModel
                .GetLastMoraleLevel(), this.Pyu = 1, this.RL1?.SetText(this.Ayu.toString()), this.Wft = this.Ayu,
                this.hLu = this.Wft;
            var e = this.Pyu - this.Ayu;
            0 != e && (this.xyu = e / LEVEL_ANIM_DURATION)
        }
        OnBeforeDestroy() {}
        OnAddEventListener() {
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, this.AMe), this.UiViewSequence
                ?.AddSequenceFinishEvent("Start", this.Dyu), this.UiViewSequence?.AddSequenceFinishEvent("Close",
                    this.Byu)
        }
        OnRemoveEventListener() {
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart, this.AMe), this
                .UiViewSequence.RemoveSequenceFinishEvent("Start", this.Dyu), this.UiViewSequence
                ?.RemoveSequenceFinishEvent("Close", this.Byu)
        }
        OnTick(e) {
            var t;
            this.dHl && (MoraleLevelDecreaseView.Ult.Start(), t = e * this.xyu, this.f$a += e, this.hLu += t, this
                .Wft = Math.max(this.Pyu, Math.round(this.hLu)), this.RL1?.SetText(this.Wft.toString()), (this
                    .Wft === this.Pyu || this.f$a > LEVEL_ANIM_EXPIRED_TIME) && (this.xyu = 0, this.dHl = !1,
                    this.Uyu = !0, this.svi()), MoraleLevelDecreaseView.Ult.Stop())
        }
        svi() {
            this.dHl = !1, this.IsHideOrHiding || this.CloseMe()
        }
    }(exports.MoraleLevelDecreaseView = MoraleLevelDecreaseView)
    .Ult = Stats_1.Stat.Create("[MoraleLevelDecreaseView]OnTick");
//# sourceMappingURL=MoraleLevelDecreaseView.js.map
