"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FindSunSpiritView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../Core/Timer/TimerSystem"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../Ui/Common/PopupCaptionItem"),
    FindSunSpiritController_1 = require("./FindSunSpiritController");
class FindSunSpiritView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.yRn = !1, this.lqe = void 0, this.jCg = () => {
            this.p4f()
        }, this.Ndf = () => {
            this.yRn || this.A6g()
        }, this.dV1 = () => {
            this.yRn || (FindSunSpiritController_1.FindSunSpiritController.FinishFindSunSpirit(), this
                .CloseMe())
        }, this.OW1 = () => {
            this.yRn || FindSunSpiritController_1.FindSunSpiritController.SelectModifier(!1)
        }, this.qW1 = () => {
            this.yRn || FindSunSpiritController_1.FindSunSpiritController.SelectModifier(!0)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIText]
        ], this.BtnBindInfo = [
            [3, this.jCg],
            [4, this.Ndf],
            [1, this.OW1],
            [2, this.qW1]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(0)
            .GetOwner()), this.lqe.SetHelpBtnActive(!0), this.lqe.SetCloseCallBack(this.dV1)
    }
    OnBeforeShow() {
        this.QWf()
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.FindSunSpiritModel.Config && FindSunSpiritController_1
            .FindSunSpiritController.FinishFindSunSpirit()
    }
    async p4f() {
        if (!this.yRn && !FindSunSpiritController_1.FindSunSpiritController.IsTriggerCooldown()) {
            this.yRn = !0;
            var i, e = ModelManager_1.ModelManager.FindSunSpiritModel,
                r = FindSunSpiritController_1.FindSunSpiritController.TriggerModifierAndFindPaths();
            if (FindSunSpiritController_1.FindSunSpiritController.StartTriggerCooldown(), this.QWf(), e
                .IsGameFinish && !e.GameFinishResult) return ControllerHolder_1.ControllerHolder
                .ScrollingTipsController.ShowTipsByTextId("LevelPlay_ShootTimesRunOutTip"), (i = e
                    .FailResetDelayTime) <= 0 ? void this.A6g() : void TimerSystem_1.GameplayTimerSystem
                .Delay(() => {
                    this.A6g()
                }, i);
            e.GameFinishResult ? (await FindSunSpiritController_1.FindSunSpiritController
                .PlaySunSpiritPerformAsync(r), FindSunSpiritController_1.FindSunSpiritController
                .FinishFindSunSpirit(), this.CloseMe()) : (FindSunSpiritController_1.FindSunSpiritController
                .PlaySunSpiritPerformAsync(r), this.yRn = !1)
        }
    }
    A6g() {
        FindSunSpiritController_1.FindSunSpiritController.ResetFindSunSpirit(() => {
            this.yRn = !1, this.QWf()
        })
    }
    QWf() {
        var i = ModelManager_1.ModelManager.FindSunSpiritModel,
            e = i.LevelConfig,
            i = i.LevelPlay,
            e = e.MaxStep - i.CurrentStep;
        this.GetText(5)
            .SetText(e.toString())
    }
}
exports.FindSunSpiritView = FindSunSpiritView;
//# sourceMappingURL=FindSunSpiritView.js.map
