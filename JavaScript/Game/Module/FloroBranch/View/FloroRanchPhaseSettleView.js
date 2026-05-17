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
            var i, t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
            t && (t = t.Id, i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId, this.$It ? FloroRanchController_1.FloroRanchController.SendFloroRanchPlayTributeRequest(t, i, i => {
                this.Fyu = i.eou, 0 !== this.Zge && AudioSystem_1.AudioSystem.ExecuteAction(this.Zge, 0), this.CloseMe(), this.PNo && this.PNo(this.Fyu)
            }) : (0 !== this.Zge && AudioSystem_1.AudioSystem.ExecuteAction(this.Zge, 0), this.Fyu = !0, this.CloseMe(), this.PNo && this.PNo(this.Fyu)))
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
    async OnBeforeStartAsync() {
        var i, t, e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
        e && (t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), i = (e = e.GetFloroRanchParamConfig()).Spine, e = e.SpineSkeletonData, t = i[i = 0 <= t && t < i.length && t < e.length ? t : 0], e = e[i], await this.SetSpineAssetByPath(t, e, this.GetSpine(11)))
    }
    OnBeforeShow() {
        var i, t, e, s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
        s && (e = (t = this.OpenParam).StageEndData, this.PNo = t.CloseCallback, t = ModelManager_1.ModelManager.FloroRanchGamePlayModel.CurStage, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), "FloroRanchStageResult", t), i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId, i = s.GetFloroRanchSubDungeonData(i).GetMaxStage() <= t, this.$It = e.ulu, t = i || !this.$It ? "Farm_Confirm" : "Farm_NewState", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t), this.Gyu = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetStageTarget(), this.GetText(3)?.SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(this.Gyu)), i = ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(Number(MathUtils_1.MathUtils.LongToBigInt(e.kru))), this.GetText(4)?.SetText(i.toString()), t = this.$It ? "FloroRanchStageSuccess" : "FloroRanchStageFail", LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t), this.GetItem(9)?.SetUIActive(this.$It), this.GetItem(10)?.SetUIActive(!this.$It), e = this.$It ? "happy" : "fail", this.GetSpine(11)?.SetAnimation(0, e, !0), t = (i = ModelManager_1.ModelManager.FloroRanchModel.GetFloroRanchRandomAudioDataByType(this.$It ? 2 : 3, s.GetVoiceCharacterType()))?.GetAudioText(), e = i?.GetAudioEvent(), t && e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), t), this.Zge = AudioSystem_1.AudioSystem.PostEvent(e), this.GetItem(7)?.SetUIActive(!0)) : this.GetItem(7)?.SetUIActive(!1), this.$It ? this.GetSpine(11).SetAnimation(0, "success", !1).AnimationComplete.Add(() => {
            this.GetSpine(11).SetAnimation(0, "success_loop", !0)
        }) : this.GetSpine(11).SetAnimation(0, "fail", !1).AnimationComplete.Add(() => {
            this.GetSpine(11).SetAnimation(0, "fail_loop", !0)
        }))
    }
}
exports.FloroRanchPhaseSettleView = FloroRanchPhaseSettleView;
//# sourceMappingURL=FloroRanchPhaseSettleView.js.map