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
    FloroRanchController_1 = require("../FloroRanchController"),
    FloroRanchDefine_1 = require("../FloroRanchDefine");
class FloroRanchPhaseSettleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Zge = 0, this.Gyu = 0, this.$It = !1, this.Fyu = !1, this.PNo = void 0, this
            .ofu = () => {
                var i, e = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
                e && (e = e.Id, i = ModelManager_1.ModelManager.FloroRanchGamePlayModel.SubInstanceId, this
                    .$It ? FloroRanchController_1.FloroRanchController.SendFloroRanchPlayTributeRequest(e,
                        i, i => {
                            this.Fyu = i.eou, 0 !== this.Zge && AudioSystem_1.AudioSystem.ExecuteAction(this
                                .Zge, 0), this.CloseMe(), this.PNo && this.PNo(this.Fyu)
                        }) : (0 !== this.Zge && AudioSystem_1.AudioSystem.ExecuteAction(this.Zge, 0), this
                        .Fyu = !0, this.CloseMe(), this.PNo && this.PNo(this.Fyu)))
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
        var i, e, t, s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
        s && (t = ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender(), e = (i = s
                .GetFloroRanchParamConfig())
            .Spine, i = i.SpineSkeletonData, t = e[e = 0 <= t && t < e.length && t < i.length ? t : 0], i =
            i[e], await this.SetSpineAssetByPath(t, i, this.GetSpine(11)), e = 1 === s.ActivityDataType, t =
            FloroRanchDefine_1.FLORO_RANCH_OTHER_VIEW_SPINE_SCALE * (e ? FloroRanchDefine_1
                .FLORO_RANCH_WEEKLY_SPINE_SCALE_FACTOR : 1), this.GetSpine(11)
            .GetOwner()
            .GetComponentByClass(UE.UIItem.StaticClass())
            .SetRelativeScale3D(new UE.Vector(t, t, t)))
    }
    OnBeforeShow() {
        var i, e, t, s = ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetCurrentActivityData();
        s && (t = (e = this.OpenParam)
            .StageEndData, this.PNo = e.CloseCallback, e = ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.CurStage, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                "FloroRanchStageResult", e), i = ModelManager_1.ModelManager.FloroRanchGamePlayModel
            .SubInstanceId, i = s.GetFloroRanchSubDungeonData(i)
            .GetMaxStage() <= e, this.$It = t.ulu, e = i || !this.$It ? "Farm_Confirm" : "Farm_NewState",
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e), this.Gyu = ModelManager_1.ModelManager
            .FloroRanchGamePlayModel.GetStageTarget(), this.GetText(3)
            ?.SetText(ModelManager_1.ModelManager.FloroRanchModel.GetCoinText(this.Gyu)), i = ModelManager_1
            .ModelManager.FloroRanchModel.GetCoinText(Number(MathUtils_1.MathUtils.LongToBigInt(t.kru))),
            this.GetText(4)
            ?.SetText(i.toString()), e = this.$It ? "FloroRanchStageSuccess" : "FloroRanchStageFail",
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), e), this.GetItem(9)
            ?.SetUIActive(this.$It), this.GetItem(10)
            ?.SetUIActive(!this.$It), t = this.$It ? "happy" : "fail", this.GetSpine(11)
            ?.SetAnimation(0, t, !0), e = (i = ModelManager_1.ModelManager.FloroRanchModel
                .GetFloroRanchRandomAudioDataByType(this.$It ? 2 : 3, s.GetVoiceCharacterType()))
            ?.GetAudioText(), t = i?.GetAudioEvent(), e ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(
                    8), e), t && (this.Zge = AudioSystem_1.AudioSystem.PostEvent(t)), this.GetItem(7)
                ?.SetUIActive(!0)) : this.GetItem(7)
            ?.SetUIActive(!1), this.$It ? this.GetSpine(11)
            .SetAnimation(0, "success", !1)
            .AnimationComplete.Add(() => {
                this.GetSpine(11)
                    .SetAnimation(0, "success_loop", !0)
            }) : this.GetSpine(11)
            .SetAnimation(0, "fail", !1)
            .AnimationComplete.Add(() => {
                this.GetSpine(11)
                    .SetAnimation(0, "fail_loop", !0)
            }))
    }
}
exports.FloroRanchPhaseSettleView = FloroRanchPhaseSettleView;
//# sourceMappingURL=FloroRanchPhaseSettleView.js.map
