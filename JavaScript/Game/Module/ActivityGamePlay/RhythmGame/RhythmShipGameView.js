"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipGameView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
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
        super(...arguments), this.dFe = 0, this.OpenParam = void 0, this.a_C = void 0, this.h_C = void 0, this.l_C = void 0, this.I0C = void 0, this.T0C = void 0, this.R0C = void 0, this.INd = void 0, this.tyC = 1, this.iyC = 0, this.ryC = 0, this.L0C = e => {
            this.T0C?.PlayCoolDownSequence(e)
        }, this.spC = e => {
            this.apC(e)
        }, this.hpC = () => {
            this.T0C?.StopCoolDownSequence()
        }, this.u_C = e => {
            e = ModelManager_1.ModelManager.RhythmGameModel?.GetScoreMultiplierByLevel(e) ?? 1;
            this.tyC = e, this.h_C?.SetText("x" + e)
        }, this.JlC = (e, t) => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, `OnRhythmGameNoteResultUpdate: result: ${e}, statistics: ` + t), void 0 !== e && this.R0C?.SetHitResult(e), this.l_C?.SetUIActive(!0), t && (this.l_C?.SetText(t.TotalScore.toString()), this.iyC = t.TotalScore, this.I0C?.SetCombo(t.Combo))
        }, this.c_C = e => {
            e && this.INd?.ShowRoleFeverInfo()
        }, this.d_C = (e, t) => {
            var i = e / ModelManager_1.ModelManager.RhythmGameModel.FeverCeiling;
            this.a_C?.SetWidth(DEFAULT_PROGESS_WIDTH * i), Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnRhythmGameFeverScoreChanged:", ["newScore", e], ["oldScore", t], ["width", DEFAULT_PROGESS_WIDTH * i])
        }, this.OiC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.PlayerCanInput && (Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----OnBtnPauseClick----"), UiManager_1.UiManager.OpenView("RhythmShipPauseView"))
        }, this.GiC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(0)
        }, this.FiC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(1)
        }, this.NiC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(2)
        }, this.ViC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(3)
        }, this.HiC = () => {
            this.ryC++, 1 === this.ryC && ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(4)
        }, this.KdC = () => {
            this.ryC--, 0 === this.ryC && ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputUp(4)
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
            [0, this.OiC]
        ]
    }
    async OnBeforeStartAsync() {
        void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 58, "RhythmShipGameView OpenParam is undefined") : (this.dFe = this.OpenParam.RoleId, this.T0C = new RhythmShipCoolDownPanel_1.RhythmShipCoolDownPanel, this.R0C = new RhythmGameHitResultPanel_1.RhythmGameHitResultPanel, this.I0C = new RhythmGameComboPanel_1.RhythmGameComboPanel, this.INd = new RhythmGameRoleInfoPanel_1.RhythmGameRoleInfoPanel, await Promise.all([this.T0C.CreateByActorAsync(this.GetItem(20).GetOwner()), this.R0C.CreateByActorAsync(this.GetItem(5).GetOwner()), this.I0C.CreateByActorAsync(this.GetItem(4).GetOwner()), this.INd.CreateThenShowByActorAsync(this.GetItem(16).GetOwner(), this.dFe)]), this.GetItem(12)?.SetUIActive(0 < this.OpenParam.AutoJudgeCount), this.apC(this.OpenParam.AutoJudgeCount))
    }
    OnBeforeShow() {
        super.OnBeforeShow(), this.GetText(3)?.SetUIActive(!1), this.GetTexture(5)?.SetUIActive(!1), this.a_C = this.GetSprite(15), this.a_C?.SetWidth(0), this.h_C = this.GetText(1), this.h_C?.SetText("x" + this.tyC), this.l_C = this.GetText(2), this.l_C?.SetText(this.iyC.toString())
    }
    apC(e) {
        var t = this.GetText(14),
            t = (t.SetText(e.toString()), t.SetChangeColor(e <= 0, t.changeColor), this.GetTexture(13));
        t.SetChangeColor(e <= 0, t.changeColor)
    }
    OnAfterShow() {
        super.OnAfterShow()
    }
    OnAddEventListener() {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameNoteResultUpdate, this.JlC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameFeverModeChanged, this.c_C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameFeverScoreChanged, this.d_C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, this.u_C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameStartCoolDown, this.L0C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameAutoJudgeCountChanged, this.spC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameEndCoolDown, this.hpC), this.GetButton(6)?.OnPointDownCallBack.Bind(this.NiC), this.GetButton(7)?.OnPointDownCallBack.Bind(this.GiC), this.GetButton(8)?.OnPointDownCallBack.Bind(this.HiC), this.GetButton(8)?.OnPointUpCallBack.Bind(this.KdC), this.GetButton(9)?.OnPointDownCallBack.Bind(this.ViC), this.GetButton(10)?.OnPointDownCallBack.Bind(this.FiC), this.GetButton(11)?.OnPointDownCallBack.Bind(this.HiC), this.GetButton(11)?.OnPointUpCallBack.Bind(this.KdC)
    }
    OnRemoveEventListener() {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameNoteResultUpdate, this.JlC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameFeverModeChanged, this.c_C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameFeverScoreChanged, this.d_C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, this.u_C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameStartCoolDown, this.L0C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameEndCoolDown, this.hpC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameAutoJudgeCountChanged, this.spC)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("Button" === e[0]) {
            var e = Number(e[1]);
            if (0 <= e && e < buttonList.length) return (e = this.GetButton(buttonList[e])?.RootUIComp) ? [e, e] : void 0
        }
    }
}
exports.RhythmShipGameView = RhythmShipGameView;
//# sourceMappingURL=RhythmShipGameView.js.map