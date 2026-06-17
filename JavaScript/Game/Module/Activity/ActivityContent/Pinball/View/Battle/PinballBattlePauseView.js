"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PinballBattlePauseView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    ButtonItem_1 = require("../../../../../Common/Button/ButtonItem"),
    ConfirmBoxDefine_1 = require("../../../../../ConfirmBox/ConfirmBoxDefine"),
    ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder"),
    PinballBattleLevelInfoTabView_1 = require("./PinballBattleLevelInfoTabView"),
    PinballBattleRoleInfoTabView_1 = require("./PinballBattleRoleInfoTabView");
class PinballBattlePauseView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.lqe = void 0, this.TQC = void 0, this.RQC = void 0,
            this.jet = void 0, this.LQC = void 0, this.bQC = void 0, this.wQC = i => {
                this.GetExtendToggle(2)
                    ?.SetToggleState(0), this.RQC?.Hide();
                var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.FormationData
                    ?.map(i => i.Q6n) ?? [];
                this.TQC.OpenParam = {
                    RoleList: t
                }, this.TQC?.Show(), this.PlayOrReplaySequence("Switch"), this.lqe?.SetTitleLocalText(
                    "Pinaball_inside_CharacterInformation")
            }, this.PQC = i => {
                this.GetExtendToggle(1)
                    ?.SetToggleState(0), this.TQC?.Hide();
                var t, e = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(this.OpenParam
                    .LevelId);
                e ? (t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel, this.RQC
                    .OpenParam = {
                        LevelId: this.OpenParam.LevelId,
                        LevelType: e.Type,
                        Score: t.Score,
                        StarInfo: t.StarInfo
                    }, this.RQC?.Show(), this.PlayOrReplaySequence("Switch"), this.lqe?.SetTitleLocalText(
                        "Pinaball_inside_LevelInformation")) : Log_1.Log.CheckError() && Log_1.Log.Error(
                    "Pinball", 87, "找不到关卡配置", ["LevelId", this.OpenParam.LevelId])
            }, this.yxu = () => {
                var i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(this.OpenParam
                        .LevelId)
                    ?.Type;
                let t = void 0;
                t = 2 === i ? 482 : 481;
                i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(t);
                i.FunctionMap.set(2, this.ZQC), ActivityControllerHolder_1.ActivityControllerHolder
                    .PinballController.OpenPinballSmallConfirmBoxView(i)
            }, this.ZQC = () => {
                ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.RequestQuit(),
                    this.CloseMe()
            }, this.JFe = () => {
                this.CloseMe()
            }, this.AQC = () => {
                var i, t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController;
                1 === this.GetExtendToggle(6)
                    ?.GetToggleState() ? (i = {
                        LevelId: this.OpenParam.LevelId,
                        IsRestart: !0,
                        IfReturnToPinballMainView: !0
                    }, UiManager_1.UiManager.OpenView("PinballFormationView", i), t.ClearGame(!0)) : t
                .Restart(), this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIExtendToggle],
            [2, UE.UIExtendToggle],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIExtendToggle],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.wQC],
            [2, this.PQC]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(() => {
                this.CloseMe()
            }), i.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), this.TQC = new PinballBattleRoleInfoTabView_1.PinballBattleRoleInfoView, i.push(
                this.TQC.CreateByActorAsync(this.GetItem(7)
                    .GetOwner())), this.RQC = new PinballBattleLevelInfoTabView_1.PinballBattleLevelInfoView, i
            .push(this.RQC.CreateByActorAsync(this.GetItem(8)
                .GetOwner())), this.jet = new ButtonItem_1.ButtonItem, this.jet?.SetFunction(this.yxu), i.push(
                this.jet.CreateThenShowByActorAsync(this.GetItem(3)
                    .GetOwner())), this.LQC = new ButtonItem_1.ButtonItem, this.LQC?.SetFunction(this.JFe), i
            .push(this.LQC.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())), this.bQC = new ButtonItem_1.ButtonItem, this.bQC?.SetFunction(this.AQC), i.push(
                this.bQC.CreateThenShowByActorAsync(this.GetItem(5)
                    .GetOwner())), await Promise.all(i)
    }
    OnStart() {
        this.GetExtendToggle(1)
            ?.SetToggleState(1, !0), this.GetExtendToggle(2)
            ?.SetToggleState(0), this.GetExtendToggle(6)
            ?.SetToggleState(0, !0);
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(this.OpenParam.LevelId),
            i = i && 0 < i.TrailRole.length;
        this.GetItem(9)
            ?.SetUIActive(!i)
    }
}
exports.PinballBattlePauseView = PinballBattlePauseView;
//# sourceMappingURL=PinballBattlePauseView.js.map
