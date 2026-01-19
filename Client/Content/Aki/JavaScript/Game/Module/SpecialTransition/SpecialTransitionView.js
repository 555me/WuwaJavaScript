"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.SpecialTransitionView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Log_1 = require("../../../Core/Common/Log"),
    SpineBackgroundById_1 = require("../../../Core/Define/ConfigQuery/SpineBackgroundById"),
    StringUtils_1 = require("../../../Core/Utils/StringUtils"),
    ModelManager_1 = require("../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../Ui/Base/UiViewBase"),
    BlackScreenFadeController_1 = require("../BlackScreen/BlackScreenFadeController");
class SpecialTransitionView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.pDe = void 0, this.nOd = void 0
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
    async Ovi() {
        void 0 !== this.pDe?.SpineId && await this.LoadSpine(this.pDe.SpineId, !0), void 0 !== this.pDe?.BgPath && this.LoadTextureBg(this.pDe.BgPath), void 0 !== this.pDe?.CustomShowUi?.IsHideCircle && !this.pDe?.CustomShowUi?.IsHideCircle || this.GetItem(3).SetUIActive(!1)
    }
    async LoadSpine(i, r) {
        var a = SpineBackgroundById_1.configSpineBackgroundById.GetConfig(i);
        if (a) {
            let i = void 0,
                e = void 0;
            e = 1 === ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() ? (i = StringUtils_1.StringUtils.IsEmpty(a.UiPrefabIdMaleVariant) ? a.UiPrefabId : a.UiPrefabIdMaleVariant, StringUtils_1.StringUtils.IsEmpty(a.AnimationNameMaleVariant) ? a.AnimationName : a.AnimationNameMaleVariant) : (i = a.UiPrefabId, a.AnimationName);
            a = this.GetItem(1);
            this.nOd = new ChildSpineView;
            try {
                await this.nOd.CreateThenShowByResourceIdAsync(i, a)
            } catch (i) {
                i instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Loading", 87, "SpecialTransitionView LoadSpine 异常", i, ["error", i.message]) : Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "SpecialTransitionView LoadSpine 异常", ["error", i])
            }
            this.nOd.PlaySpineAnimation(e, r)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Loading", 87, "SpecialTransitionView LoadSpine 配置不存在", ["id", i])
    }
    LoadTextureBg(i) {
        this.TrySetTextureByPath(i, this.GetTexture(2))
    }
}
exports.SpecialTransitionView = SpecialTransitionView;
class ChildSpineView extends UiPanelBase_1.UiPanelBase {
    PlaySpineAnimation(e, r = !0) {
        var i = (0, puerts_1.$ref)(void 0);
        if (void 0 !== e && "" !== e) {
            this.RootItem?.GetAllAttachUIChildren(i);
            var a = (0, puerts_1.$unref)(i);
            for (let i = 0; i < a.Num(); i++) {
                var t = a.Get(i);
                t.IsA(UE.UISpineRenderable.StaticClass()) && (t = t.GetOwner().GetComponentByClass(UE.SpineSkeletonAnimationComponent.StaticClass())) && (t.SetAnimation(0, e, r), Log_1.Log.CheckInfo()) && Log_1.Log.Info("Loading", 87, "SpecialTransitionView 播放Spine动画", ["spineName", e], ["isLoop", r])
            }
        }
    }
}
//# sourceMappingURL=SpecialTransitionView.js.map