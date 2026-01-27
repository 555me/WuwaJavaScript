"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchPhaseSettleView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    FloroRanchController_1 = require("../FloroRanchController");
class FloroRanchPhaseSettleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Zge = 0, this.Gyu = 0, this.$It = !1, this.Fyu = !1, this.PNo = void 0, this.ofu = () => {
            var i = ModelManager_1.ModelManager.FloroRanchModel.GetActivityData().Id,
                t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId;
            this.$It ? FloroRanchController_1.FloroRanchController.SendFloroRanchPlayTributeRequest(i, t, i => {
                this.Fyu = i.eou, 0 !== this.Zge && AudioSystem_1.AudioSystem.ExecuteAction(this.Zge, 0), this.CloseMe(), this.PNo && this.PNo(this.Fyu)
            }) : (0 !== this.Zge && AudioSystem_1.AudioSystem.ExecuteAction(this.Zge, 0), this.Fyu = !0, this.CloseMe(), this.PNo && this.PNo(this.Fyu))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.SpineSkeletonAnimationComponent]
        ], this.BtnBindInfo = [
            [5, this.ofu]
        ]
    }
    OnBeforeShow() {
        var i = this.OpenParam,
            t = i.StageEndData,
            i = (this.PNo = i.CloseCallback, ModelManager_1.ModelManager.FloroRanchGamePlayModel.CurStage),
            e = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "FloroRanchStageResult", i), ModelManager_1.ModelManager.FloroRanchModel.GetActivityData()),
            s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId,
            e = e.GetFloroRanchSubDungeonData(s).GetMaxStage() <= i,
            s = (this.$It = t.ulu, e || !this.$It ? "Farm_Confirm" : "Farm_NewState"),
            i = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), s), this.Gyu = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetStageTarget(), this.GetText(3)?.SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(this.Gyu)), ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(Number(MathUtils_1.MathUtils.LongToBigInt(t.kru)))),
            e = (this.GetText(4)?.SetText(i.toString()), this.$It ? "FloroRanchStageSuccess" : "FloroRanchStageFail"),
            s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e), this.GetItem(9)?.SetUIActive(this.$It), this.GetItem(10)?.SetUIActive(!this.$It), this.$It ? "happy" : "fail"),
            t = (this.GetSpine(11)?.SetAnimation(0, s, !0), ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRandomAudioDataByType(this.$It ? 2 : 3));
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), t.GetAudioText()), this.Zge = AudioSystem_1.AudioSystem.PostEvent(t.GetAudioEvent()), this.$It ? this.GetSpine(11).SetAnimation(0, "success", !1).AnimationComplete.Add(() => {
            this.GetSpine(11).SetAnimation(0, "success_loop", !0)
        }) : this.GetSpine(11).SetAnimation(0, "fail", !1).AnimationComplete.Add(() => {
            this.GetSpine(11).SetAnimation(0, "fail_loop", !0)
        })
    }
}
exports.FloroRanchPhaseSettleView = FloroRanchPhaseSettleView;
//# sourceMappingURL=FloroRanchPhaseSettleView.js.map