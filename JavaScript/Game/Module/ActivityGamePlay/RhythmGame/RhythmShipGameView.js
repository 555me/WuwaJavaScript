"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipGameView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TouchUiEditApplyHelper_1 = require("../../../InputSettings/TouchUiEdit/TouchUiEditApplyHelper"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    RhythmGameComboPanel_1 = require("./RhythmGameComboPanel"),
    RhythmGameHitResultPanel_1 = require("./RhythmGameHitResultPanel"),
    RhythmGameRoleInfoPanel_1 = require("./RhythmGameRoleInfoPanel"),
    RhythmShipCoolDownPanel_1 = require("./RhythmShipCoolDownPanel"),
    DEFAULT_PROGESS_WIDTH = 475,
    buttonList = [6, 7, 8, 9, 10, 11];
class RhythmShipGameView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.OpenParam = void 0, this.rvC = void 0, this.ovC = void 0, this
            .nvC = void 0, this.EUC = void 0, this.e7C = void 0, this.t7C = void 0, this.INd = void 0, this
            .WHC = 1, this.KHC = 0, this.Ftp = 0, this.Z$C = 0, this.i7C = e => {
                this.e7C?.PlayCoolDownSequence(e)
            }, this.r7C = e => {
                this.o7C(e)
            }, this.n7C = () => {
                this.e7C?.StopCoolDownSequence()
            }, this.avC = e => {
                e = ModelManager_1.ModelManager.RhythmGameModel?.GetScoreMultiplierByLevel(e) ?? 1;
                this.WHC = e, this.ovC?.SetText("x" + e)
            }, this.nuC = (e, t) => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31,
                        `OnRhythmGameNoteResultUpdate: result: ${e}, statistics: ` + t), void 0 !== e && this
                    .t7C?.SetHitResult(e), this.nvC?.SetUIActive(!0), t && (this.nvC?.SetText(t.TotalScore
                        .toString()), this.KHC = t.TotalScore, this.EUC?.SetCombo(t.Combo))
            }, this.hvC = e => {
                e && this.INd?.ShowRoleFeverInfo()
            }, this.lvC = (e, t) => {
                var i = e / ModelManager_1.ModelManager.RhythmGameModel.FeverCeiling;
                this.rvC?.SetWidth(DEFAULT_PROGESS_WIDTH * i), this.Ftp = e, Log_1.Log.CheckInfo() && Log_1.Log
                    .Info("RhythmGame", 31, "OnRhythmGameFeverScoreChanged:", ["newScore", e], ["oldScore", t],
                        ["width", DEFAULT_PROGESS_WIDTH * i])
            }, this.PoC = () => {
                ControllerHolder_1.ControllerHolder.RhythmGameController.PlayerCanInput && (Log_1.Log
                    .CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----OnBtnPauseClick----"), UiManager_1
                    .UiManager.OpenView("RhythmShipPauseView"))
            }, this.AoC = () => {
                ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(0)
            }, this.DoC = () => {
                ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(1)
            }, this.UoC = () => {
                ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(2)
            }, this.xoC = () => {
                ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(3)
            }, this.BoC = () => {
                this.Z$C++, 1 === this.Z$C && ControllerHolder_1.ControllerHolder.RhythmGameController
                    .OnPlayerInputDown(4)
            }, this.ObC = () => {
                this.Z$C--, 0 === this.Z$C && ControllerHolder_1.ControllerHolder.RhythmGameController
                    .OnPlayerInputUp(4)
            }, this.Eug = e => {
                4 === e && this.JXC()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [9, UE.UIButtonComponent],
            [10, UE.UIButtonComponent],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem],
            [13, UE.UITexture],
            [14, UE.UIText],
            [15, UE.UISprite],
            [16, UE.UIItem],
            [17, UE.UITexture],
            [18, UE.UIItem],
            [19, UE.UIText],
            [20, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.PoC]
        ]
    }
    async OnBeforeStartAsync() {
        void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 58,
            "RhythmShipGameView OpenParam is undefined") : (this.dFe = this.OpenParam.RoleId, this.e7C =
            new RhythmShipCoolDownPanel_1.RhythmShipCoolDownPanel, this.t7C = new RhythmGameHitResultPanel_1
            .RhythmGameHitResultPanel, this.EUC = new RhythmGameComboPanel_1.RhythmGameComboPanel, this
            .INd = new RhythmGameRoleInfoPanel_1.RhythmGameRoleInfoPanel, await Promise.all([this.e7C
                .CreateByActorAsync(this.GetItem(20)
                    .GetOwner()), this.t7C.CreateByActorAsync(this.GetItem(5)
                    .GetOwner()), this.EUC.CreateByActorAsync(this.GetItem(4)
                    .GetOwner()), this.INd.CreateThenShowByActorAsync(this.GetItem(16)
                    .GetOwner(), this.dFe)
            ]), this.GetItem(12)
            ?.SetUIActive(0 < this.OpenParam.AutoJudgeCount), this.o7C(this.OpenParam.AutoJudgeCount), this
            .JXC())
    }
    OnBeforeShow() {
        super.OnBeforeShow(), this.GetText(3)
            ?.SetUIActive(!1), this.GetTexture(5)
            ?.SetUIActive(!1), this.rvC = this.GetSprite(15), this.rvC?.SetWidth(DEFAULT_PROGESS_WIDTH * (this
                .Ftp / ModelManager_1.ModelManager.RhythmGameModel.FeverCeiling)), this.ovC = this.GetText(1),
            this.ovC?.SetText("x" + this.WHC), this.nvC = this.GetText(2), this.nvC?.SetText(this.KHC
            .toString()), this.Z$C = 0
    }
    o7C(e) {
        var t = this.GetText(14),
            t = (t.SetText(e.toString()), t.SetChangeColor(e <= 0, t.changeColor), this.GetTexture(13));
        t.SetChangeColor(e <= 0, t.changeColor)
    }
    OnAfterShow() {
        super.OnAfterShow()
    }
    OnAddEventListener() {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnRhythmGameNoteResultUpdate, this.nuC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnRhythmGameFeverModeChanged, this.hvC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .OnRhythmGameFeverScoreChanged, this.lvC), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, this.avC), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnRhythmGameStartCoolDown, this.i7C), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnRhythmGameAutoJudgeCountChanged, this.r7C), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnRhythmGameEndCoolDown, this.n7C), Info_1.Info.IsInTouch() &&
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTouchUiEditSave, this.Eug), this.GetButton(
                6)
            ?.OnPointDownCallBack.Bind(this.UoC), this.GetButton(7)
            ?.OnPointDownCallBack.Bind(this.AoC), this.GetButton(8)
            ?.OnPointDownCallBack.Bind(this.BoC), this.GetButton(8)
            ?.OnPointUpCallBack.Bind(this.ObC), this.GetButton(8)
            ?.OnPointCancelCallBack.Bind(this.ObC), this.GetButton(9)
            ?.OnPointDownCallBack.Bind(this.xoC), this.GetButton(10)
            ?.OnPointDownCallBack.Bind(this.DoC), this.GetButton(11)
            ?.OnPointDownCallBack.Bind(this.BoC), this.GetButton(11)
            ?.OnPointUpCallBack.Bind(this.ObC), this.GetButton(11)
            ?.OnPointCancelCallBack.Bind(this.ObC)
    }
    OnRemoveEventListener() {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
                .OnRhythmGameNoteResultUpdate, this.nuC), EventSystem_1.EventSystem.Remove(EventDefine_1
                .EEventName.OnRhythmGameFeverModeChanged, this.hvC), EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnRhythmGameFeverScoreChanged, this.lvC), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, this.avC), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameStartCoolDown, this.i7C), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameEndCoolDown, this.n7C), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameAutoJudgeCountChanged, this.r7C), Info_1
            .Info.IsInTouch() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTouchUiEditSave,
                this.Eug)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("Button" === e[0]) {
            var e = Number(e[1]);
            if (0 <= e && e < buttonList.length) return (e = this.GetButton(buttonList[e])
                ?.RootUIComp) ? [e, e] : void 0
        }
    }
    JXC() {
        Info_1.Info.IsInTouch() && TouchUiEditApplyHelper_1.TouchUiEditApplyHelper.ApplyCommonTouchUiEditData(4,
            this, "UiView_RhythmShipGame")
    }
}
exports.RhythmShipGameView = RhythmShipGameView;
//# sourceMappingURL=RhythmShipGameView.js.map
