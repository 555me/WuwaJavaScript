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
        super(...arguments), this.dFe = 0, this.OpenParam = void 0, this.DfC = void 0, this.UfC = void 0, this.xfC = void 0, this.AwC = void 0, this.S4C = void 0, this.M4C = void 0, this.INd = void 0, this.l8C = 1, this._8C = 0, this.ZQC = 0, this.iVC = 0, this.E4C = e => {
            this.S4C?.PlayCoolDownSequence(e)
        }, this.I4C = e => {
            this.T4C(e)
        }, this.R4C = () => {
            this.S4C?.StopCoolDownSequence()
        }, this.kfC = e => {
            e = ModelManager_1.ModelManager.RhythmGameModel?.GetScoreMultiplierByLevel(e) ?? 1;
            this.l8C = e, this.UfC?.SetText("x" + e)
        }, this.X1C = (e, t) => {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, `OnRhythmGameNoteResultUpdate: result: ${e}, statistics: ` + t), void 0 !== e && this.M4C?.SetHitResult(e), this.xfC?.SetUIActive(!0), t && (this.xfC?.SetText(t.TotalScore.toString()), this._8C = t.TotalScore, this.AwC?.SetCombo(t.Combo))
        }, this.qfC = e => {
            e && this.INd?.ShowRoleFeverInfo()
        }, this.OfC = (e, t) => {
            var i = e / ModelManager_1.ModelManager.RhythmGameModel.FeverCeiling;
            this.DfC?.SetWidth(DEFAULT_PROGESS_WIDTH * i), this.ZQC = e, Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "OnRhythmGameFeverScoreChanged:", ["newScore", e], ["oldScore", t], ["width", DEFAULT_PROGESS_WIDTH * i])
        }, this.yrC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.PlayerCanInput && (Log_1.Log.CheckInfo() && Log_1.Log.Info("RhythmGame", 31, "----OnBtnPauseClick----"), UiManager_1.UiManager.OpenView("RhythmShipPauseView"))
        }, this.SrC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(0)
        }, this.MrC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(1)
        }, this.ErC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(2)
        }, this.IrC = () => {
            ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(3)
        }, this.TrC = () => {
            this.iVC++, 1 === this.iVC && ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputDown(4)
        }, this.WIC = () => {
            this.iVC--, 0 === this.iVC && ControllerHolder_1.ControllerHolder.RhythmGameController.OnPlayerInputUp(4)
        }, this.Eug = e => {
            4 === e && this.zHC()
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
            [0, this.yrC]
        ]
    }
    async OnBeforeStartAsync() {
        void 0 === this.OpenParam ? Log_1.Log.CheckError() && Log_1.Log.Error("RhythmGame", 58, "RhythmShipGameView OpenParam is undefined") : (this.dFe = this.OpenParam.RoleId, this.S4C = new RhythmShipCoolDownPanel_1.RhythmShipCoolDownPanel, this.M4C = new RhythmGameHitResultPanel_1.RhythmGameHitResultPanel, this.AwC = new RhythmGameComboPanel_1.RhythmGameComboPanel, this.INd = new RhythmGameRoleInfoPanel_1.RhythmGameRoleInfoPanel, await Promise.all([this.S4C.CreateByActorAsync(this.GetItem(20).GetOwner()), this.M4C.CreateByActorAsync(this.GetItem(5).GetOwner()), this.AwC.CreateByActorAsync(this.GetItem(4).GetOwner()), this.INd.CreateThenShowByActorAsync(this.GetItem(16).GetOwner(), this.dFe)]), this.GetItem(12)?.SetUIActive(0 < this.OpenParam.AutoJudgeCount), this.T4C(this.OpenParam.AutoJudgeCount), this.zHC())
    }
    OnBeforeShow() {
        super.OnBeforeShow(), this.GetText(3)?.SetUIActive(!1), this.GetTexture(5)?.SetUIActive(!1), this.DfC = this.GetSprite(15), this.DfC?.SetWidth(DEFAULT_PROGESS_WIDTH * (this.ZQC / ModelManager_1.ModelManager.RhythmGameModel.FeverCeiling)), this.UfC = this.GetText(1), this.UfC?.SetText("x" + this.l8C), this.xfC = this.GetText(2), this.xfC?.SetText(this._8C.toString()), this.iVC = 0
    }
    T4C(e) {
        var t = this.GetText(14),
            t = (t.SetText(e.toString()), t.SetChangeColor(e <= 0, t.changeColor), this.GetTexture(13));
        t.SetChangeColor(e <= 0, t.changeColor)
    }
    OnAfterShow() {
        super.OnAfterShow()
    }
    OnAddEventListener() {
        super.OnAddEventListener(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameNoteResultUpdate, this.X1C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameFeverModeChanged, this.qfC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameFeverScoreChanged, this.OfC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, this.kfC), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameStartCoolDown, this.E4C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameAutoJudgeCountChanged, this.I4C), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmGameEndCoolDown, this.R4C), Info_1.Info.IsInTouch() && EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnTouchUiEditSave, this.Eug), this.GetButton(6)?.OnPointDownCallBack.Bind(this.ErC), this.GetButton(7)?.OnPointDownCallBack.Bind(this.SrC), this.GetButton(8)?.OnPointDownCallBack.Bind(this.TrC), this.GetButton(8)?.OnPointUpCallBack.Bind(this.WIC), this.GetButton(8)?.OnPointCancelCallBack.Bind(this.WIC), this.GetButton(9)?.OnPointDownCallBack.Bind(this.IrC), this.GetButton(10)?.OnPointDownCallBack.Bind(this.MrC), this.GetButton(11)?.OnPointDownCallBack.Bind(this.TrC), this.GetButton(11)?.OnPointUpCallBack.Bind(this.WIC), this.GetButton(11)?.OnPointCancelCallBack.Bind(this.WIC)
    }
    OnRemoveEventListener() {
        super.OnRemoveEventListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameNoteResultUpdate, this.X1C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameFeverModeChanged, this.qfC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameFeverScoreChanged, this.OfC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameSpeedLevelConfigIndexChanged, this.kfC), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameStartCoolDown, this.E4C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameEndCoolDown, this.R4C), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmGameAutoJudgeCountChanged, this.I4C), Info_1.Info.IsInTouch() && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnTouchUiEditSave, this.Eug)
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("Button" === e[0]) {
            var e = Number(e[1]);
            if (0 <= e && e < buttonList.length) return (e = this.GetButton(buttonList[e])?.RootUIComp) ? [e, e] : void 0
        }
    }
    zHC() {
        Info_1.Info.IsInTouch() && TouchUiEditApplyHelper_1.TouchUiEditApplyHelper.ApplyCommonTouchUiEditData(4, this, "UiView_RhythmShipGame")
    }
}
exports.RhythmShipGameView = RhythmShipGameView;
//# sourceMappingURL=RhythmShipGameView.js.map