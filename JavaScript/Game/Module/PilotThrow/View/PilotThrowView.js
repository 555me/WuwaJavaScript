"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PilotThrowView = void 0;
const UE = require("ue"),
    IComponent_1 = require("../../../../UniverseEditor/Interface/IComponent"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputDistributeDefine_1 = require("../../../Ui/InputDistribute/InputDistributeDefine"),
    UiProhibitFightInputCenter_1 = require("../../../Ui/InputDistribute/UiProhibit/UiProhibitFightInputCenter"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    PilotThrowTargetItem_1 = require("./PilotThrowTargetItem"),
    NUMBERIN_ANIM = "Number_In";
class PilotThrowView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Kti = [], this.$pt = void 0, this.B6e = () => {
            ControllerHolder_1.ControllerHolder.PilotThrowController.RequestChangePilotState(!1),
                ControllerHolder_1.ControllerHolder.LevelPlayController.LogReportMotorcycleLevelPlay(
                    ModelManager_1.ModelManager.PilotThrowModel.GetCurrentInteractHookPoint(), 4, void 0, 1
                    );
            var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
            e && e.Entity && e.Entity.GetComponent(45)
                ?.StopAllSkills("铁驭中断,停止技能");
            for (const t of this.Kti) t.Close();
            this.Kti.length = 0, this.CloseMe()
        }, this.jZd = () => {
            ControllerHolder_1.ControllerHolder.PilotThrowController.RequestChangePilotState(!0),
                ControllerHolder_1.ControllerHolder.LevelPlayController.LogReportMotorcycleLevelPlay(
                    ModelManager_1.ModelManager.PilotThrowModel.GetCurrentInteractHookPoint(), 4, void 0, 2
                    );
            for (const e of this.Kti) e.Close();
            this.Kti.length = 0, this.CloseMeAsync()
        }, this.bpr = () => {
            for (const e of this.Kti) e.Close();
            this.Kti.length = 0, this.CloseMeAsync()
        }, this.Fef = e => {
            this.$pt?.StopSequenceByKey("Ready_In"), this.$pt?.StopSequenceByKey("Ready_Out"), this.$pt
                ?.PlayLevelSequenceByName(e ? "Ready_In" : "Ready_Out")
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIArtText],
            [2, UE.UIButtonComponent],
            [3, UE.UIItem],
            [4, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.B6e],
            [2, this.jZd]
        ]
    }
    async OnBeforeStartAsync() {
        var e = ModelManager_1.ModelManager.PilotThrowModel.GetPilotThrowTargets();
        this.GetArtText(1)
            ?.SetText(e.length.toString()), this.kyr(), await this.WZd(e), this.GetItem(4)
            ?.SetUIActive(!1)
    }
    OnStart() {
        this.$pt?.PlayLevelSequenceByName(NUMBERIN_ANIM), this.Fk1()
    }
    OnBeforeShow() {
        super.OnBeforeShow(), ControllerHolder_1.ControllerHolder.PilotThrowController
        .GenerateProjectilePoints(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TeleportStart,
            this.bpr)
    }
    OnBeforeHide() {
        super.OnBeforeHide(), ControllerHolder_1.ControllerHolder.PilotThrowController.ClearProjectilePoints(),
            ControllerHolder_1.ControllerHolder.CameraController.MainModel.FightCamera.LogicComponent
            .ExitSpecialGameplayCamera(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .TeleportStart, this.bpr)
    }
    OnBeforeDestroy() {
        this.Vk1()
    }
    kyr() {
        this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    async WZd(e) {
        this.Kti.length = 0;
        var t = [];
        for (const r of e) {
            var i = new PilotThrowTargetItem_1.PilotThrowTargetItem(r);
            i.OnTargetInOutRange = this.Fef;
            let e = "UiItem_IronCrossbowPoint";
            r.VisualType === IComponent_1.EPilotThrowPointVisualType.PlantFlag && (e =
                "UiItem_IronCrossbowMoralePoint"), t.push(i.CreateThenShowByResourceIdAsync(e, UiLayer_1
                .UiLayer.WorldSpaceUiRootItem)), this.Kti.push(i)
        }
        await Promise.all(t)
    }
    OnTick(e) {
        for (const t of this.Kti) t.OnTick(e)
    }
    CheckCondition() {
        return !0
    }
    GetDistributeTags() {
        return [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput
            .CameraRotationTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRootTag
        ]
    }
    Fk1() {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.RegisterExtraRefreshData(this.Info.Name, this)
    }
    Vk1() {
        UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.UnRegisterExtraRefreshData(this.Info.Name)
    }
}
exports.PilotThrowView = PilotThrowView;
//# sourceMappingURL=PilotThrowView.js.map
