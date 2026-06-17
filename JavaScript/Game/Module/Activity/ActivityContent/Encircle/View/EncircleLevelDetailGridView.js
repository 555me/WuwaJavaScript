"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.EncircleLevelDetailGridView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityEncircleController_1 = require("../ActivityEncircleController"),
    EncircleDefine_1 = require("../EncircleDefine");
class EncircleLevelDetailGridView extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.hyc = 0, this.r$t = !1, this.bbg = !1, this.Rbg = void 0, this.FTg = e => {
            this.Og(this.hyc)
        }, this.J9_ = () => {
            var e = ConfigManager_1.ConfigManager.ActivityEncircleConfig.GetEncircleChallengeConfig(this.Rbg
                    .PreId)
                .LevelTitle,
                e = ConfigManager_1.ConfigManager.TextConfig.GetMultiTextByKey(e, e);
            ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                "Encirle_DifficultyLockTips_Text", e)
        }, this.Lbg = e => {
            this.Rbg && this.bbg && (UiManager_1.UiManager.GetViewByName("EncircleLevelDetailView")
                .ChangeDifficultyIndex(this.Rbg.Difficulty), 1 === e) && this.SetClickRedDotState()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Lbg]
        ]
    }
    OnStart() {
        this.AddEventListener(), this.GetExtendToggle(0)
            ?.OnUndeterminedClicked.Add(this.J9_)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.EncircleDataUpdate, this.FTg)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.EncircleDataUpdate, this.FTg)
    }
    Refresh(e, i, t) {
        this.Og(e), this.Pqe()
    }
    GetChallengeDifficulty() {
        if (this.Rbg) return this.Rbg.Difficulty
    }
    Pqe() {
        let e = "EncircleLevelType_Single";
        1 === this.GetChallengeDifficulty() && (e = "EncircleLevelType_Couple"), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(2), e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e)
    }
    Og(e) {
        this.hyc = e, this.Rbg = ConfigManager_1.ConfigManager.ActivityEncircleConfig
            .GetEncircleChallengeConfig(this.hyc);
        e = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData();
        this.r$t = e.CheckChallengeComplete(this.hyc), this.bbg = 0 === this.Rbg.PreId || e
            .CheckChallengeComplete(this.Rbg.PreId), this.bbg && this.SetToggleActive(), this.wbg(), this.Dyn()
    }
    Dyn() {
        var e;
        this.r$t ? (e = ActivityEncircleController_1.ActivityEncircleController.GetEncircleData(), this.GetText(
                    4)
                ?.SetUIActive(!0), LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(4),
                    "Encircle_FewestSteps", e.GetChallengeRecord(this.hyc))) : this.GetText(4)
            ?.SetUIActive(!1)
    }
    wbg() {
        this.GetItem(3)
            ?.SetUIActive(this.r$t), this.GetItem(1)
            ?.SetUIActive(this.bbg), this.GetItem(5)
            ?.SetUIActive(!this.bbg), this.GetExtendToggle(0)
            ?.SetToggleState(this.bbg ? 1 : 2)
    }
    SetToggleActive() {
        this.GetExtendToggle(0)
            ?.SetToggleState(1), this.SetClickRedDotState()
    }
    SetClickRedDotState() {
        var e = ActivityEncircleController_1.ActivityEncircleController.ActivityId;
        ModelManager_1.ModelManager.ActivityModel.SaveActivityData(e, EncircleDefine_1.ENCIRCLE_REDPOINT_KEY,
            this.hyc, 0, 1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
            .RefreshCommonActivityRedDot, e)
    }
    OnBeforeDestroy() {
        this.RemoveEventListener()
    }
}
exports.EncircleLevelDetailGridView = EncircleLevelDetailGridView;
//# sourceMappingURL=EncircleLevelDetailGridView.js.map
