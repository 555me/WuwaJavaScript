"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FlagChallengeOccupiedSuccessView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    DELAY_CLOSE_TIME = 2e3,
    ROLLING_DURATION = 500;
class FlagChallengeOccupiedSuccessView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.RL1 = void 0, this.xOi = void 0, this.gSm = void 0,
            this.AMe = () => {
                this.svi()
            }, this.AIf = (e, t) => {
                "Sequence_Level_Switch" === t && this.QSC()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIText],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        var e = this.OpenParam.ActivityId,
            t = (this.RL1 = this.GetArtText(0), this.RL1 && (this.RL1.GetOwner()
                    .OnSequencePlayEvent.Bind(this.AIf), t = ModelManager_1.ModelManager
                    .FlagChallengeBattleModel.GetPreCalculatedLevel(), this.RL1.SetText(t.toString())), this
                .OpenParam.StrongholdId),
            e = ModelManager_1.ModelManager.FlagChallengeModel.GetFlagChallengeData(e)
            .GetStrongholdData(t);
        this.GetItem(2)
            .SetUIActive(e.IsBossStronghold())
    }
    OnBeforeShow() {}
    OnAfterShow() {
        (this.RL1?.GetOwner())
        ?.OnSequencePlayEvent.Unbind(), this.Rbt()
    }
    OnBeforeDestroy() {
        this.YN1(), this.XSC()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotNetworkStart, this.AMe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotNetworkStart, this.AMe)
    }
    svi() {
        this.IsHideOrHiding || this.CloseMe()
    }
    Rbt() {
        this.YN1(), this.xOi = TimerSystem_1.GameplayTimerSystem.Delay(() => {
            this.xOi = void 0, this.svi()
        }, DELAY_CLOSE_TIME)
    }
    YN1() {
        this.xOi && (TimerSystem_1.GameplayTimerSystem.Remove(this.xOi), this.xOi = void 0)
    }
    XSC() {
        this.gSm && (TimerSystem_1.GameplayTimerSystem.Remove(this.gSm), this.gSm = void 0)
    }
    QSC() {
        let t = 0;
        const i = ModelManager_1.ModelManager.FlagChallengeBattleModel.GetPreCalculatedLevel(),
            s = ModelManager_1.ModelManager.FlagChallengeBattleModel.GetCalculatedLevel();
        this.gSm = TimerSystem_1.GameplayTimerSystem.Forever(e => {
            (t += e) >= ROLLING_DURATION ? (this.XSC(), this.RL1?.SetText(s.toString())) : (e = Math
                .min(t / ROLLING_DURATION, 1), e = 1 - Math.pow(1 - e, 3), e = MathUtils_1.MathUtils
                .Lerp(i, s, e), this.RL1?.SetText(Math.round(e)
                    .toString()))
        }, TimerSystem_1.MIN_TIME)
    }
}
exports.FlagChallengeOccupiedSuccessView = FlagChallengeOccupiedSuccessView;
//# sourceMappingURL=FlagChallengeOccupiedSuccessView.js.map
