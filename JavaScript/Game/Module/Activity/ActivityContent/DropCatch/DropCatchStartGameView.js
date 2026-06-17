"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchStartGameView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    DropCatchGameplayRoleView_1 = require("./Gameplay/Views/DropCatchGameplayRoleView");
class DropCatchStartGameView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.lqe = void 0, this.vQg = void 0, this.hof = () => {
            ControllerHolder_1.ControllerHolder.DropCatchGameplayController.StartGameplay(this.OpenParam
                .GameplayId), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UIButtonComponent],
            [3, UE.UIArtText],
            [4, UE.UIText],
            [5, UE.SpineSkeletonAnimationComponent],
            [6, UE.UIItem]
        ], this.BtnBindInfo = [
            [2, this.hof]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.zDn(), this.cQg()])
    }
    async zDn() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe.CreateThenShowByActorAsync(this
            .GetItem(1)
            .GetOwner()), this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        })
    }
    async cQg() {
        var i = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(this.OpenParam
            .GameplayId);
        i ? (this.vQg = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView, i = {
                RoleId: i.RoleId
            }, this.vQg.OpenParam = i, await this.vQg.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner()), this.vQg.PlayAnimation("idle_bowl_R")) : Log_1.Log.CheckError() && Log_1.Log
            .Error("DropCatch", 87, "DropCatchStartGameView Gameplay config not found", ["GameplayId", this
                .OpenParam.GameplayId
            ])
    }
    OnStart() {
        var i = ConfigManager_1.ConfigManager.DropCatchConfig.GetDropCatchGameplayById(this.OpenParam
            .GameplayId);
        i ? (LguiUtil_1.LguiUtil.TrySetLocalTextNew(this.GetText(0), i.Desc), 0 < this.OpenParam.HistoryScore ?
            (this.GetArtText(3)
                ?.SetUIActive(!0), this.GetText(4)
                ?.SetUIActive(!1), this.GetArtText(3)
                ?.SetText(this.OpenParam.HistoryScore.toString())) : (this.GetArtText(3)
                ?.SetUIActive(!1), this.GetText(4)
                ?.SetUIActive(!0)), this.GetSpine(5)
            ?.SetAnimation(0, "happy_R", !0)) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87,
            "DropCatchStartGameView Gameplay config not found", ["GameplayId", this.OpenParam.GameplayId])
    }
}
exports.DropCatchStartGameView = DropCatchStartGameView;
//# sourceMappingURL=DropCatchStartGameView.js.map
