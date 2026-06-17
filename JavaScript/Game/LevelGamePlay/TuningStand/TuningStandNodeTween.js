"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TuningStandNodeTween = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    Vector_1 = require("../../../Core/Utils/Math/Vector"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    GlobalData_1 = require("../../GlobalData"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    LevelSequencePlayer_1 = require("../../Module/Common/LevelSequencePlayer"),
    LoadAsyncPromise_1 = require("../../Module/UiComponent/LoadAsyncPromise"),
    TuningStandDefine_1 = require("./TuningStandDefine");
class TuningStandNodeTween {
    constructor(i, e) {
        this.NodeItem = i, this.CurveNameX = e, this.TweenerX = void 0, this.TweenerZ = void 0, this.DelegateX =
            void 0, this.DelegateZ = void 0, this.CurveX = void 0, this.CurveZ = void 0, this.SequencePlayer =
            void 0, this.Icu = i => {
                var e = this.NodeItem.D_K2_GetComponentLocation(),
                    i = Vector_1.Vector.Create(i, e.Y, e.Z)
                    .ToUeVector();
                this.NodeItem.D_K2_SetWorldLocation(i, !1, void 0, !1)
            }, this.Dcu = i => {
                var e = this.NodeItem.D_K2_GetComponentLocation(),
                    e = Vector_1.Vector.Create(e.X, e.Y, i)
                    .ToUeVector();
                this.NodeItem.D_K2_SetWorldLocation(e, !1, void 0, !1)
            }, this.t5u = () => {
                this.TweenerX && (this.TweenerX = void 0), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .TuningStandSuccessShowEnd)
            }, this.i5u = () => {
                this.TweenerZ && (this.TweenerZ = void 0)
            }, this.DelegateX = (0, puerts_1.toManualReleaseDelegate)(this.Icu), this.DelegateZ = (0, puerts_1
                .toManualReleaseDelegate)(this.Dcu), this.SequencePlayer = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.NodeItem)
    }
    async InitCurveDamage() {
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("TuningTrail03"),
            i = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.CurveFloat),
            i = (this.CurveZ = await i.Promise, ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(this
                .CurveNameX)),
            i = new LoadAsyncPromise_1.LoadAsyncPromise(i, UE.CurveFloat);
        this.CurveX = await i.Promise
    }
    PlayTween(i, e, t = !0) {
        this.TweenerX = UE.LTweenBPLibrary.FloatTo(GlobalData_1.GlobalData.World, this.DelegateX, i.X, e.X,
                TuningStandDefine_1.FX_FLYING_TIME), this.TweenerZ = UE.LTweenBPLibrary.FloatTo(GlobalData_1
                .GlobalData.World, this.DelegateZ, i.Z, e.Z, TuningStandDefine_1.FX_FLYING_TIME), this.NodeItem
            .SetUIActive(t), this.NodeItem.D_K2_SetWorldLocation(i, !1, void 0, !1), this.SequencePlayer
            .PlayLevelSequenceByName("Start"), this.TweenerX && (this.TweenerX.SetEase(28), this.TweenerX
                .SetCurveFloat(this.CurveX), this.TweenerX.OnCompleteCallBack.Bind(this.t5u)), this.TweenerZ && (
                this.TweenerZ.SetEase(28), this.TweenerZ.SetCurveFloat(this.CurveZ), this.TweenerZ
                .OnCompleteCallBack.Bind(this.i5u))
    }
    Clear() {
        (0, puerts_1.releaseManualReleaseDelegate)(this.Icu), (0, puerts_1.releaseManualReleaseDelegate)(this.Dcu),
        this.CurveX = void 0, this.CurveZ = void 0, this.TweenerX && (this.TweenerX = void 0), this.TweenerZ && (
            this.TweenerZ = void 0), this.SequencePlayer = void 0
    }
}
exports.TuningStandNodeTween = TuningStandNodeTween;
//# sourceMappingURL=TuningStandNodeTween.js.map
