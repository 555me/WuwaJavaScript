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
        super(...arguments), this.OpenParam = void 0, this.lqe = void 0, this.P9C = void 0, this.A9C = void 0, this.jet = void 0, this.U9C = void 0, this.D9C = void 0, this.x9C = i => {
            this.GetExtendToggle(2)?.SetToggleState(0), this.A9C?.Hide();
            var t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel.FormationData?.map(i => i.Q6n) ?? [];
            this.P9C.OpenParam = {
                RoleList: t
            }, this.P9C?.Show(), this.PlayOrReplaySequence("Switch"), this.lqe?.SetTitleLocalText("Pinaball_inside_CharacterInformation")
        }, this.B9C = i => {
            this.GetExtendToggle(1)?.SetToggleState(0), this.P9C?.Hide();
            var t, e = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(this.OpenParam.LevelId);
            e ? (t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubModel, this.A9C.OpenParam = {
                LevelId: this.OpenParam.LevelId,
                LevelType: e.Type,
                Score: t.Score,
                StarInfo: t.StarInfo
            }, this.A9C?.Show(), this.PlayOrReplaySequence("Switch"), this.lqe?.SetTitleLocalText("Pinaball_inside_LevelInformation")) : Log_1.Log.CheckError() && Log_1.Log.Error("Pinball", 87, "找不到关卡配置", ["LevelId", this.OpenParam.LevelId])
        }, this.yxu = () => {
            var i = ConfigManager_1.ConfigManager.PinballConfig?.GetPinballLevelConfigById(this.OpenParam.LevelId)?.Type;
            let t = void 0;
            t = 2 === i ? 482 : 481;
            i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(t);
            i.FunctionMap.set(2, this.nHC), ActivityControllerHolder_1.ActivityControllerHolder.PinballController.OpenPinballSmallConfirmBoxView(i)
        }, this.nHC = () => {
            ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController.RequestQuit(), this.CloseMe()
        }, this.JFe = () => {
            this.CloseMe()
        }, this.k9C = () => {
            var i, t = ControllerHolder_1.ControllerHolder.KuroSimpleCombatController.CurSubController;
            1 === this.GetExtendToggle(6)?.GetToggleState() ? (i = {
                LevelId: this.OpenParam.LevelId,
                IsRestart: !0,
                IfReturnToPinballMainView: !0
            }, UiManager_1.UiManager.OpenView("PinballFormationView", i), t.ClearGame(!0)) : t.Restart(), this.CloseMe()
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
            [1, this.x9C],
            [2, this.B9C]
        ]
    }
    async OnBeforeStartAsync() {
        var i = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), i.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), this.P9C = new PinballBattleRoleInfoTabView_1.PinballBattleRoleInfoView, i.push(this.P9C.CreateByActorAsync(this.GetItem(7).GetOwner())), this.A9C = new PinballBattleLevelInfoTabView_1.PinballBattleLevelInfoView, i.push(this.A9C.CreateByActorAsync(this.GetItem(8).GetOwner())), this.jet = new ButtonItem_1.ButtonItem, this.jet?.SetFunction(this.yxu), i.push(this.jet.CreateThenShowByActorAsync(this.GetItem(3).GetOwner())), this.U9C = new ButtonItem_1.ButtonItem, this.U9C?.SetFunction(this.JFe), i.push(this.U9C.CreateThenShowByActorAsync(this.GetItem(4).GetOwner())), this.D9C = new ButtonItem_1.ButtonItem, this.D9C?.SetFunction(this.k9C), i.push(this.D9C.CreateThenShowByActorAsync(this.GetItem(5).GetOwner())), await Promise.all(i)
    }
    OnStart() {
        this.GetExtendToggle(1)?.SetToggleState(1, !0), this.GetExtendToggle(2)?.SetToggleState(0), this.GetExtendToggle(6)?.SetToggleState(0, !0);
        var i = ConfigManager_1.ConfigManager.PinballConfig.GetPinballLevelConfigById(this.OpenParam.LevelId),
            i = i && 0 < i.TrailRole.length;
        this.GetItem(9)?.SetUIActive(!i)
    }
}
exports.PinballBattlePauseView = PinballBattlePauseView;
//# sourceMappingURL=PinballBattlePauseView.js.map