"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerSettleViewBase = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    UiCameraAnimationController_1 = require("../../../UiCameraAnimation/UiCameraAnimationController"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GuessJokerDialogLogic_1 = require("../Data/GuessJokerDialogLogic"),
    GuessJokerDefine_1 = require("../GuessJokerDefine"),
    GuessJokerUtils_1 = require("../GuessJokerUtils"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation");
class GuessJokerSettleViewBase extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.CameraName = void 0, this.zOg = void 0, this.LWf = () => {
            var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId();
            ControllerHolder_1.ControllerHolder.GuessJokerController.RequestJokerGuessRematch(e, () => {
                this.CloseMe()
            })
        }, this.sOt = () => {
            var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId();
            ModelManager_1.ModelManager.GuessJokerGamePlayModel.ExitGame();
            let i = !1;
            var r = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetGuessJokerGameData(e)
                .FirstPass;
            (i = !ModelManager_1.ModelManager.GuessJokerGamePlayModel.IsFinish && r ? !0 : i) && e ===
                GuessJokerDefine_1.GUESS_JOKER_JINXI_LEVEL_ID ? (ModelManager_1.ModelManager
                    .GuessJokerGamePlayModel?.HideAllGuessJokerNpc(), this.CloseMe()) : ModelManager_1
                .ModelManager.GuessJokerGamePlayModel.OpenSelectRoleView()
                .then(() => {
                    this.CloseMe()
                })
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIText],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIItem],
            [7, UE.UIText],
            [8, UE.UIText]
        ], this.BtnBindInfo = [
            [4, this.LWf],
            [5, this.sOt]
        ]
    }
    OnStart() {
        let e = !0;
        var i = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId(),
            i = ModelManager_1.ModelManager.SpringManorModel.ActivityData.GetGuessJokerGameData(i)
            .FirstPass;
        !ModelManager_1.ModelManager.GuessJokerGamePlayModel.IsFinish && i && (e = !1), this.GetButton(4)
            ?.RootUIComp.SetUIActive(e)
    }
    OnBeforeShow() {
        this.PauseTimeDilation(), this.zOg || (this.zOg = new GuessJokerDialogLogic_1.GuessJokerDialogLogic),
            this.zOg.InitData({
                GetDialogItem: e => this.GetItem(6),
                GetDialogText: e => this.GetText(8)
            }), this.GetItem(6)
            ?.SetUIActive(!1);
        var e = this.GetText(1),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(e, "GuessJoker_WinText", this.GetWinnerName()), this
                .SetTextureByPath(this.GetEmojiTexturePath(), this.GetTexture(2)), this.GetText(3)
                .ShowTextNew(this.GetDescText()), ModelManager_1.ModelManager.GuessJokerGamePlayModel
                .GetPlayerNameByType(1));
        this.GetText(7)
            .SetText(e)
    }
    OnAfterShow() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel?.SetActiveDialogLogic(this.zOg), ModelManager_1
            .ModelManager.GuessJokerGamePlayModel?.SetNpcPokerState(this.GetNpcPokerState())
    }
    OnBeforeHide() {
        ModelManager_1.ModelManager.GuessJokerGamePlayModel?.SetActiveDialogLogic(void 0), this.zOg?.Clear(),
            this.ResumeTimeDilation()
    }
    PauseTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("GuessJokerSettleViewBase")
    }
    ResumeTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("GuessJokerSettleViewBase")
    }
    PushCameraHandle(e, i, r) {
        var a = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetRoleId(),
            a = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByRoleId(a);
        void 0 !== a && (a = a.SettleCameraId, a = GuessJokerUtils_1.GuessJokerUtils.GetCameraNameByCameraId(
            a)) && (this.CameraName = a, UiCameraAnimationController_1.UiCameraAnimationController
                .PushCameraHandle(a, i, r))
    }
    PopCameraHandle(e, i, r, a) {
        this.CameraName && (UiCameraAnimationController_1.UiCameraAnimationController.PopCameraHandle(this
            .CameraName, i, r, a), this.CameraName = void 0)
    }
}
exports.GuessJokerSettleViewBase = GuessJokerSettleViewBase;
//# sourceMappingURL=GuessJokerSettleViewBase.js.map
