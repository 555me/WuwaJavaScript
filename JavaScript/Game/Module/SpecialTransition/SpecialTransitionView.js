"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialTransitionView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../Core/Common/Log"),
    SpineBackgroundById_1 = require("../../../Core/Define/ConfigQuery/SpineBackgroundById"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    BlackScreenFadeController_1 = require("../BlackScreen/BlackScreenFadeController");
class SpecialTransitionView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.pDe = void 0, this.nOd = void 0, this.EFc = -1
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.pDe = this.OpenParam;
        var i = BlackScreenFadeController_1.BlackScreenFadeController.GetHierarchyIndex();
        this.RootItem?.SetHierarchyIndex(i), await this.Ovi()
    }
    OnBeforeHide() {
        -1 !== this.EFc && (AudioSystem_1.AudioSystem.ExecuteAction(this.EFc, 0), this.EFc = -1)
    }
    async Ovi() {
        void 0 !== this.pDe?.SpineId && await this.LoadSpine(this.pDe.SpineId, !0), void 0 !== this.pDe
            ?.BgPath && this.LoadTextureBg(this.pDe.BgPath), void 0 !== this.pDe?.CustomShowUi?.IsHideCircle &&
            !this.pDe?.CustomShowUi?.IsHideCircle || this.GetItem(3)
            .SetUIActive(!1), void 0 !== this.pDe?.AkEvent && this.MZi(this.pDe.AkEvent)
    }
    MZi(i) {
        StringUtils_1.StringUtils.IsEmpty(i) || (i = (0, AudioSystem_1.parseAudioEventPath)(i)) && (this.EFc =
            AudioSystem_1.AudioSystem.PostEvent(i))
    }
    async LoadSpine(i, t) {
        var r = SpineBackgroundById_1.configSpineBackgroundById.GetConfig(i);
        if (r) {
            let i = void 0,
                e = void 0;
            e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? (i = StringUtils_1
                .StringUtils.IsEmpty(r.UiPrefabIdMaleVariant) ? r.UiPrefabId : r.UiPrefabIdMaleVariant,
                StringUtils_1.StringUtils.IsEmpty(r.AnimationNameMaleVariant) ? r.AnimationName : r
                .AnimationNameMaleVariant) : (i = r.UiPrefabId, r.AnimationName);
            r = this.GetItem(1);
            this.nOd = new ChildSpineView;
            try {
                await this.nOd.CreateThenShowByResourceIdAsync(i, r)
            } catch (i) {
                i instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Loading", 87,
                        "SpecialTransitionView LoadSpine 异常", i, ["error", i.message]) : Log_1.Log
                .CheckError() && Log_1.Log.Error("Loading", 87, "SpecialTransitionView LoadSpine 异常", ["error",
                        i
                    ])
            }
            this.nOd.PlaySpineAnimation(e, t)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "SpecialTransitionView LoadSpine 配置不存在",
            ["id", i])
    }
    LoadTextureBg(i) {
        this.TrySetTextureByPath(i, this.GetTexture(2))
    }
}
exports.SpecialTransitionView = SpecialTransitionView;
class ChildSpineView extends UiPanelBase_1.UiPanelBase {
    PlaySpineAnimation(e, t = !0) {
        var i = (0, puerts_1.$ref)(void 0);
        if (void 0 !== e && "" !== e) {
            this.RootItem?.GetAllAttachUIChildren(i);
            var r = (0, puerts_1.$unref)(i);
            for (let i = 0; i < r.Num(); i++) {
                var s = r.Get(i);
                s.IsA(UE.UISpineRenderable.StaticClass()) && (s = s.GetOwner()
                    .GetComponentByClass(UE.SpineSkeletonAnimationComponent.StaticClass())) && (s
                    .SetAnimation(0, e, t), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Loading", 87,
                    "SpecialTransitionView 播放Spine动画", ["spineName", e], ["isLoop", t])
            }
        }
    }
}
//# sourceMappingURL=SpecialTransitionView.js.map
