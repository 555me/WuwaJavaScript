"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymThird5DifficultySelectView = void 0;
const AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    LordGymEntranceSetById_1 = require("../../../../Core/Define/ConfigQuery/LordGymEntranceSetById"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    LordGymDefine_1 = require("../LordGymDefine"),
    LordGymDifficultySelectView_1 = require("./LordGymDifficultySelectView"),
    LordGymThirdLevelItem_1 = require("./LordGymThirdLevelItem"),
    CLICK_CHALLENGE_BUTTON_CD = 500;
class LordGymThird5DifficultySelectView extends LordGymDifficultySelectView_1.LordGymDifficultySelectView {
    constructor() {
        super(...arguments), this.Flow = void 0, this.SPe = void 0, this.c5a = 0, this.LastHideLandscapeValue =
            0, this.I5t = () => {
                var e = {
                        EntranceSetId: this.LordEntranceSetId,
                        IsPlaySpecialSequence: !1,
                        NeedBlackScreenAnim: !0
                    },
                    r = ModelManager_1.ModelManager.LordGymModel.GetLordGymThird5BossSequenceActor();
                r && r.SequencePlayer?.PlayReverse(), UiManager_1.UiManager.OpenView(
                    "LordGymThird5BossSelectView", e, () => {
                        UiManager_1.UiManager.CloseView("LordGymThird5DifficultySelectView")
                    })
            }
    }
    CreateItem() {
        var e = new LordGymThirdLevelItem_1.LordGymThirdLevelItem;
        return e.OnToggleClick = this.OnLordDifficultyToggleClick, e.CanExecuteChangeCallBack = this
            .CanLordDifficultyToggleChange, e
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.CaptionItem
            ?.SetHomeBtnShowState(!1), this.GetButton(14)
            .OnClickCallBack.Unbind(), this.GetButton(14)
            .OnClickCallBack.Bind(this.I5t), this.OpenParam?.IsPlaySpecialSequence ? (this.UiViewSequence
                .StartSequenceName = "StartZ", AudioSystem_1.AudioSystem.PostEvent(LordGymDefine_1
                    .LORD_GYM_THIRD_AUDIO_BOSS)) : this.UiViewSequence.StartSequenceName = "Start01"
    }
    OnStartChallenge() {
        var e = TimeUtil_1.TimeUtil.GetServerTimeStamp();
        this.c5a > e || (this.c5a = e + CLICK_CHALLENGE_BUTTON_CD, e = this.LordDifficultyScrollView
            .GetSelectedGridIndex(), e = this.LordList[e], ModelManager_1.ModelManager.LordGymModel
            .EntryChallengeId = e, (e = LordGymEntranceSetById_1.configLordGymEntranceSetById.GetConfig(this
                .LordEntranceSetId)) && (ModelManager_1.ModelManager.InstanceDungeonEntranceModel
                .InstanceId = e.DungeonId, ControllerHolder_1.ControllerHolder
                .InstanceDungeonEntranceController.ContinueEntranceFlow()))
    }
    RefreshDetail() {
        super.RefreshDetail(), "Switch" === this.SPe?.GetCurrentSequence() ? this.SPe.ReplaySequenceByKey(
            "Switch") : this.SPe?.PlayLevelSequenceByName("Switch")
    }
    async OnHandlePostLoadSceneAsync(e) {
        e && await ModelManager_1.ModelManager.LordGymModel.EnterLordGymThird5BossScene(!1)
    }
    async OnHandlePreReleaseSceneAsync(e) {
        return e && (ModelManager_1.ModelManager.LordGymModel.ExitLordGymThird5BossScene(), ModelManager_1
            .ModelManager.LordGymModel.DestroyLordGymThird5BossSequenceActor()), Promise.resolve()
    }
    OnHandleLoadScene() {
        UiSceneManager_1.UiSceneManager.InitLordSkeletalHandle(), ControllerHolder_1.ControllerHolder
            .LordGymController.CreateLordModelByEntranceId(), ControllerHolder_1.ControllerHolder
            .LordGymController.LoadLordModelByEntranceId(this.LordEntranceId, !0, !0)
    }
}
exports.LordGymThird5DifficultySelectView = LordGymThird5DifficultySelectView;
//# sourceMappingURL=LordGymThird5DifficultySelectView.js.map
