"use strict";
var __decorate = this && this.__decorate || function (i, t, a, e) {
    var s, o = arguments.length,
        n = o < 3 ? t : null === e ? e = Object.getOwnPropertyDescriptor(t, a) : e;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(i, t, a, e);
    else
        for (var h = i.length - 1; 0 <= h; h--)(s = i[h]) && (n = (o < 3 ? s(n) : 3 < o ? s(t, a, n) : s(t, a)) ||
            n);
    return 3 < o && n && Object.defineProperty(t, a, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchUiCardComponent = void 0;
const AudioSystem_1 = require("../../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    FloroRanchComponentDefine_1 = require("../FloroRanchComponentDefine"),
    FloroRanchUiItemBaseComponent_1 = require("./FloroRanchUiItemBaseComponent");
let FloroRanchUiCardComponent = class FloroRanchUiCardComponent extends FloroRanchUiItemBaseComponent_1
    .FloroRanchUiItemBaseComponent {
        constructor() {
            super(...arguments), this.wpu = void 0
        }
        async PlayShowAnim() {
            return this.wpu || (this.wpu = await this.CreateUiItem()), ModelManager_1.ModelManager
                .FloroRanchGamePlayModel.IsSkip ? await this.ShowUiItem() : await this.wpu.PlayShowAnim(), this.wpu
        }
        async CreateUiItem() {
            var i = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
            if (i) return i.BindSpineItem(this.OwnerEntity)
        }
        async PlayHideAnim() {
            this.wpu && (ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip ? await this.HideUiItem() :
                await this.wpu.PlayHideAnim(), this.wpu.UnbindData(), this.wpu = void 0)
        }
        async ShowUiItem() {
            this.wpu && await this.wpu.ShowUiItem()
        }
        async HideUiItem() {
            this.wpu && await this.wpu.HideUiItem()
        }
        async PlayNormalAnim() {
            !this.wpu || ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip || (this.PlayVideo(), await this
                .wpu.PlayNormalAnim())
        }
        Pause() {
            this.wpu && this.wpu.Pause()
        }
        Resume() {
            this.wpu && this.wpu.Resume()
        }
        OnExit() {
            this.wpu && (this.wpu.UnbindData(), this.wpu = void 0)
        }
        GetUiItem() {
            return this.wpu || Log_1.Log.CheckWarn() && Log_1.Log.Warn("FloroRanchGamePlay", 78,
                "FloroRanchUiCardComponent GetUiItem 实体不存在", ["entityId", this.OwnerEntity.EntityId]), this.wpu
        }
        async MoveToTarget(i) {
            this.wpu && (ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip ? this.wpu
                .MoveToOriginalPositionImmediate() : (this.wpu.SetLayerTop(), await this.wpu.MoveToItem(i
                    .GetRootItem())))
        }
        async MoveToOriginalPosition() {
            this.wpu && (ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip ? this.wpu
                .MoveToOriginalPositionImmediate() : (this.wpu.ResetLayer(), await this.wpu
                    .MoveToOriginalPosition()))
        }
        RefreshEvolveItem() {
            this.wpu && this.wpu.RefreshEvolveItem()
        }
        RefreshRemainTimeItem() {
            this.wpu && this.wpu.RefreshRemainTimeItem()
        }
        async PlayEatAnim() {
            !this.wpu || ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip || (this.PlayVideo(), await this
                .wpu.PlayEatAnim())
        }
        async PlayBeEatAnim() {
            this.wpu && (ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip ? await this.HideUiItem() : (
                this.PlayVideo(), await this.wpu.PlayBeEatAnim()), this.wpu.UnbindData(), this.wpu = void 0)
        }
        async PlaySacrificeAnim() {
            this.wpu && (ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip ? await this.HideUiItem() : (
                this.PlayVideo(), await this.wpu.PlaySacrificeAnim()), this.CheckIsExit() || (this.wpu
                .UnbindData(), this.wpu = void 0))
        }
        async PlayFusionHideAnim() {
            this.wpu && (ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip ? await this.HideUiItem() : (
                    this.PlayVideo(), await this.wpu.PlayFusionHideAnim()), this.wpu.UnbindData(), this.wpu =
                void 0)
        }
        async PlayFusionShowAnim() {
            this.wpu || (this.wpu = await this.CreateUiItem()), ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .IsSkip ? await this.ShowUiItem() : (this.PlayVideo(), await this.wpu.PlayFusionShowAnim())
        }
        async PlayEvolveUpAnim() {
            !this.wpu || ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip || (this.PlayVideo(), await this
                .wpu.PlayEvolveUpAnim())
        }
        PlayVideo() {
            var i;
            this.wpu && !ModelManager_1.ModelManager.FloroRanchGamePlayModel.IsSkip && (i = this.OwnerEntity
                .CheckGetComponent(1)
                .CardData, AudioSystem_1.AudioSystem.PostEvent(i.Video))
        }
    };
FloroRanchUiCardComponent = __decorate([(0, FloroRanchComponentDefine_1.RegisterFloroRanchEntityComponent)(9)],
    FloroRanchUiCardComponent), exports.FloroRanchUiCardComponent = FloroRanchUiCardComponent;
//# sourceMappingURL=FloroRanchUiCardComponent.js.map
