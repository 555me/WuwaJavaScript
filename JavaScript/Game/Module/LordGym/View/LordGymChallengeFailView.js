"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.LordGymChallengeFailView = void 0;
const UE = require("ue"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    TrainingView_1 = require("../../TrainingDegree/TrainingView"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LordGymController_1 = require("../LordGymController"),
    LordGymDefine_1 = require("../LordGymDefine");
class LordGymChallengeFailView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.syi = 0, this.e3t = void 0, this.THl = void 0, this.bHl = void 0, this.Qre =
            void 0, this.VK0 = !1, this.LHl = () => {
                3 === this.Qre ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                    .EnterEntrance(LordGymDefine_1.THIRD_ENTRANCE_ID) : 1 === this.Qre && this.VK0 ?
                    ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(
                        LordGymDefine_1.FIRST_ENTRANCE_ID) : 2 === this.Qre && this.VK0 && ControllerHolder_1
                    .ControllerHolder.InstanceDungeonEntranceController.EnterEntrance(LordGymDefine_1
                        .SECOND_ENTRANCE_ID), this.CloseMe()
            }, this.AHl = () => {
                2 !== this.Qre || this.VK0 ? 3 === this.Qre ? ControllerHolder_1.ControllerHolder
                    .InstanceDungeonEntranceController.RestartInstanceDungeon() : 1 !== this.Qre && 2 !== this
                    .Qre || !this.VK0 || (ModelManager_1.ModelManager.LordGymModel.EntryChallengeId = this.syi,
                        ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController
                        .RestartInstanceDungeon()) : LordGymController_1.LordGymController.LordGymBeginRequest(
                        this.syi), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIButtonComponent],
            [9, UE.UIText],
            [10, UE.UITexture],
            [11, UE.UIText],
            [12, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam;
        this.syi = e.LordId, this.Qre = e.Version, this.VK0 = e.IsFromGuide, this.THl = new ButtonItem_1
            .ButtonItem, this.bHl = new ButtonItem_1.ButtonItem, await Promise.all([this.THl
                ?.CreateThenShowByActorAsync(this.GetItem(2)
                    .GetOwner()), this.bHl?.CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner())
            ]), this.THl.SetFunction(this.LHl), this.bHl.SetFunction(this.AHl), 2 === this.Qre ? (this.THl
                .SetLocalTextNew("Text_GymReturnToWorld_Text"), this.bHl.SetLocalTextNew(
                    "Text_GymReChallenge_Text")) : 3 === this.Qre ? (this.THl.SetLocalTextNew(
                "ChanllengeBackToCockpit"), this.bHl.SetLocalTextNew("Text_GymReChallenge_Text")) : 1 === this
            .Qre && this.VK0 && (this.THl.SetLocalTextNew("Text_GymReturnToLordGym_Text"), this.bHl
                .SetLocalTextNew("Text_GymReChallenge_Text")), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                5), "Text_GymFail_Text")
    }
    OnStart() {
        this.e3t = new TrainingView_1.TrainingView, this.e3t.Show(this.GetHorizontalLayout(7))
    }
}
exports.LordGymChallengeFailView = LordGymChallengeFailView;
//# sourceMappingURL=LordGymChallengeFailView.js.map
