"use strict";
var __decorate = this && this.__decorate || function (e, t, i, o) {
    var s, r = arguments.length,
        n = r < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, i) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) n = Reflect.decorate(e, t, i, o);
    else
        for (var c = e.length - 1; 0 <= c; c--)(s = e[c]) && (n = (r < 3 ? s(n) : 3 < r ? s(t, i, n) : s(t, i)) ||
            n);
    return 3 < r && n && Object.defineProperty(t, i, n), n
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.UiRoleHuluLightSequenceComponent = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../../Core/Actor/ActorSystem"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ObjectUtils_1 = require("../../../../../Core/Utils/ObjectUtils"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    CharacterNameDefines_1 = require("../../../../NewWorld/Character/Common/CharacterNameDefines"),
    UiModelComponentDefine_1 = require("../../Define/UiModelComponentDefine"),
    UiModelComponentBase_1 = require("../UiModelComponentBase"),
    UiModelComponentInterface_1 = require("../UiModelComponentInterface");
let UiRoleHuluLightSequenceComponent = class UiRoleHuluLightSequenceComponent extends UiModelComponentBase_1
    .UiModelComponentBase {
        constructor() {
            super(...arguments), this.n$t = void 0, this.SPe = void 0, this.b2t = void 0, this.hJ = ResourceSystem_1
                .ResourceSystem.InvalidId
        }
        OnInit() {
            this.n$t = this.Owner.CheckGetComponent(1)
        }
        OnStart() {}
        fBr() {
            var e = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("LevelSequence_HuluLight");
            this.hJ = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.LevelSequence, e => {
                var t;
                ObjectUtils_1.ObjectUtils.IsValid(e) && ((t = new UE.MovieSceneSequencePlaybackSettings)
                        .bRestoreState = !0, t.bPauseAtEnd = !0, this.b2t = ActorSystem_1.ActorSystem.Spawn(
                            UE.LevelSequenceActor.StaticClass(), MathUtils_1.MathUtils
                            .DefaultTransformDouble, void 0), this.b2t.PlaybackSettings = t, this.b2t
                        .SetSequence(e), this.SPe = this.b2t.SequencePlayer, this.SPe) && this
                    .PlayLightSequence()
            }, 100, "Ui.UiSceneModel")
        }
        PlayLightSequence() {
            var e, t;
            this.SPe ? (this.b2t.bOverrideInstanceData = !0, e = this.b2t.DefaultInstanceData, t = this.n$t
                    .MainMeshComponent.D_GetSocketTransform(CharacterNameDefines_1.CharacterNameDefines
                        .GLIDEING_SOCKETNAME), t = new UE.TransformDouble(t.GetLocation()), t = UE.KismetMathLibrary
                    .Conv_TransformDoubleToTransform(t), e.TransformOrigin = t, this.SPe.Play()) : this.hJ ===
                ResourceSystem_1.ResourceSystem.InvalidId && this.fBr()
        }
        StopLightSequence() {
            this.SPe ? this.SPe.Stop() : this.hJ !== ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1
                .ResourceSystem.CancelAsyncLoad(this.hJ), this.hJ = ResourceSystem_1.ResourceSystem.InvalidId)
        }
        OnEnd() {
            this.StopLightSequence();
            const e = this.b2t;
            TimerSystem_1.GameplayTimerSystem.Next(() => {
                ActorSystem_1.ActorSystem.Put("UiRoleHuluLightSequenceComponent.OnEnd", e)
            }), this.SPe = void 0, this.b2t = void 0
        }
        OnModelVisibleChange(e) {
            e || this.StopLightSequence()
        }
    };
UiRoleHuluLightSequenceComponent = __decorate([(0, UiModelComponentInterface_1.RegisterUiModelComponentImplements)(0), (
        0, UiModelComponentDefine_1.RegisterUiModelComponent)(22)], UiRoleHuluLightSequenceComponent), exports
    .UiRoleHuluLightSequenceComponent = UiRoleHuluLightSequenceComponent;
//# sourceMappingURL=UiRoleHuluLightSequenceComponent.js.map
