"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DrinksSceneController = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    Rotator_1 = require("../../../../Core/Utils/Math/Rotator"),
    Vector_1 = require("../../../../Core/Utils/Math/Vector"),
    ObjectUtils_1 = require("../../../../Core/Utils/ObjectUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    SimpleLevelSequenceActor_1 = require("../../../LevelGamePlay/StaticScene/SimpleLevelSequenceActor"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    RefCompDefine_1 = require("../../../NewWorld/SceneItem/RefCompController/RefCompDefine"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiCameraAnimationController_1 = require("../../UiCameraAnimation/UiCameraAnimationController"),
    UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager"),
    SEQUENCE_PATH = "DrinksSeqDrinkBase",
    MULTI_PARAM = 1e6,
    DRINK_EVENT = "play_ui_springfestival_mixwine_pour_{0}_{1}",
    stateMap = new Map([
        [0, "Dislike"],
        [1, "Like"],
        [2, "MaxLike"]
    ]);
class DrinksSceneController {
    constructor() {
        this.SimpleSequenceActor = void 0, this.CupActor = void 0, this.CurOrnament = 0, this.IsJump = !0, this
            .IsBatchingEnd = !1, this.IgnorePause = !1, this.NeedBatching = !1, this.SceneCamera = void 0, this
            .RelativeLocation = Vector_1.Vector.Create(), this.OrnamentLocation = Vector_1.Vector.Create(), this
            .OrnamentRotation = Rotator_1.Rotator.Create(), this.BatchingLocation = Vector_1.Vector.Create(), this
            .l2g = () => {
                ControllerHolder_1.ControllerHolder.BlackScreenController.RemoveBlackScreen("Close", "DrinksShake"),
                    EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlotSequenceStarted, this.l2g),
                    UiLayer_1.UiLayer.SetShowMaskLayer("DrinksGameplayView", !1), this.SimpleSequenceActor
                    .PlayToMark("G", void 0, void 0, new RefCompDefine_1.PlayRateStruct, !1);
                var i = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData(),
                    t = ModelManager_1.ModelManager.DrinksModel.GetRoleId();
                this.UpdateCupActor(i, t, !0), this.CupActor.Water_HighProcess_Seq = -100, this.CupActor
                    .UpdateGobletLiguid()
            }, this.F9g = (i, t) => {
                t || this.vCg()
            }, this.vCg = () => {
                this.IgnorePause = !0, this.jhC(this.CupActor, !0), this.SimpleSequenceActor.PlayToMark("G", void 0,
                        void 0, new RefCompDefine_1.PlayRateStruct, !0), EventSystem_1.EventSystem.Remove(
                        EventDefine_1.EEventName.PlotViewChange, this.F9g), EventSystem_1.EventSystem.Remove(
                        EventDefine_1.EEventName.PlotSequenceEnd, this.vCg), ModelManager_1.ModelManager.DrinksModel
                    .EnterNextStep()
            }, this.pxe = () => {
                var i;
                this.IgnorePause ? this.IgnorePause = !1 : this.IsJump ? (this.IsJump = !1, this
                        .PlayStepEndSequence()) : this.IsBatchingEnd ? (this.IsBatchingEnd = !1, this
                        .PlayStepEndSequence()) : (i = ModelManager_1.ModelManager.DrinksModel.GetCurStep()) <= 1 ?
                    ModelManager_1.ModelManager.DrinksModel.EnterNextStep() : 4 === i && this.OnMixShowEnd()
            }, this.vxe = () => {
                this.CupActor?.SetActorHiddenInGame(!0)
            }, this.HoC = () => {
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBlackFadeScreenStart, this.HoC),
                    TimerSystem_1.TimerSystem.Delay(() => {
                        var i = ModelManager_1.ModelManager.DrinksModel.GetRoleId();
                        ModelManager_1.ModelManager.DrinksModel.FlowSpecialRotationByRoleId(i, !0), 3 ===
                            ModelManager_1.ModelManager.DrinksModel.GameplayOpenWay ? (
                                UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor(), this
                                .ShowNpc()) : UiCameraAnimationManager_1.UiCameraAnimationManager
                            .DisablePlayerActor()
                    }, 950)
            }, this.NpcEntitySet = new Set, this.IsShowing = !1, this.CacheRoleId = 0, this.CacheLocation = Vector_1
            .Vector.Create(), this.CacheRotation = Rotator_1.Rotator.Create(), this.CacheMainColorPalette = [0, 0,
                0, 0
            ], this.CacheWaterHighProcess = 0, this.CacheWaterCenterOffset = 0, this.CacheWaterMaskWidth = 0, this
            .CacheWaterLineColor = [0, 0, 0, 0], this.CacheWaterColorHigh = [0, 0, 0, 0], this
            .CacheWaterColorMiddle = [0, 0, 0, 0], this.CacheWaterColorDown = [0, 0, 0, 0], this.CacheUpColorAdd = [
                0, 0, 0, 0
            ], this.CacheUpLightColor = [0, 0, 0, 0], this.CacheColorMidHighProcess = 0, this
            .CacheColorMidHighWidth = 0, this.CacheColorDownMidProcess = 0, this.CacheColorDownMidWidth = 0, this
            .CacheUpLightMaskProcess = 0, this.CacheWaterRoughness = 0, this.CacheWaterMetallic = 0, this
            .CacheFresnelRangeWater = 0, this.CacheFresnelColorAdd = [0, 0, 0, 0], this.CacheRefractIntensity = 0,
            this.CacheBubbleIntensity = 0, this.CacheBubbleSpeed = 0, this.CacheBatchingTag = [0, 0], this
            .CacheBatchPosHeightScale = 0, this.CacheOrnamentScale = 0, this.CacheOrnamentLocation = Vector_1.Vector
            .Create(), this.CacheOrnamentRotation = Rotator_1.Rotator.Create(), this.CacheBatchingScale1 = 0, this
            .CacheBatchingScale2 = 0, this.CacheBatchPosScale = 0, this.CacheBatchPos1 = Vector_1.Vector.Create(),
            this.CacheBatchPos2 = Vector_1.Vector.Create(), this.CacheOrnamentTag = 0, this.CacheBatching01 = 0,
            this.CacheBatching02 = 0
    }
    async InitOnGameStart() {
        this.DestroySeq(), await this.InitSeq(), this.InitCup(), this.CacheRoleId = ModelManager_1.ModelManager
            .DrinksModel.GetRoleId()
    }
    async InitSeq() {
        const t = new CustomPromise_1.CustomPromise;
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(SEQUENCE_PATH);
        return ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.LevelSequence, i => {
            ObjectUtils_1.ObjectUtils.IsValid(i) && (this.SimpleSequenceActor ? this.SimpleSequenceActor
                .SetSequenceData(i) : (this.SimpleSequenceActor = new SimpleLevelSequenceActor_1
                    .default(i), this.SimpleSequenceActor.AddOnPauseCallback(this.pxe), this
                    .SimpleSequenceActor.AddOnStopCallback(this.vxe)), this.IgnorePause = !0, this
                .SimpleSequenceActor.PlayToMark("B", void 0, void 0, new RefCompDefine_1.PlayRateStruct,
                    !0)), t.SetResult(!0)
        }, 100), t.Promise
    }
    InitCup() {
        var i = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("Cups"), 0);
        i ? (this.CupActor = i, this.CupActor.DrinkOrnament_Tag = 0, this.CupActor.DrinksIngredientsFall_Tag01 = 0,
                this.CupActor.DrinksIngredientsFall_Tag02 = 0, this.jhC(this.CupActor, !1), i = ModelManager_1
                .ModelManager.DrinksModel.GetRoleId(), this.UpdateCupLocationOrigin(this.CupActor, i)) : this
            .CupActor = void 0
    }
    UpdateCupLocationOrigin(i, t) {
        var e = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("CupsTranform"),
            0);
        if (e) {
            var s = e.D_K2_GetActorLocation(),
                t = ConfigManager_1.ConfigManager.DrinksConfig.GetInviteConfigByRole(t),
                h = (s.Z += t.CupZOffset / CommonDefine_1.THOUSAND, i.GetComponentsByTag(UE.NiagaraComponent
                    .StaticClass(), FNameUtil_1.FNameUtil.GetDynamicFName("CupInvisible"))),
                r = (i.D_K2_SetActorLocation(s, !1, void 0, !1), i.K2_SetActorRotation(e.K2_GetActorRotation(), !1),
                    h.Num());
            this.RelativeLocation.Z = -t.CupZOffset / CommonDefine_1.THOUSAND;
            for (let i = 0; i < r; i++) h.Get(i)
                .K2_SetRelativeLocation(this.RelativeLocation.ToUeVectorOld(), !1, void 0, !1)
        }
    }
    OnStepSequenceStart() {
        2 !== ModelManager_1.ModelManager.DrinksModel.GetCurStep() ? this.BeginPlayDrinksLevelSequence() : (
            ModelManager_1.ModelManager.DrinksModel.GetProxy()
            .HideClose(), this.BeginPlayBatchingLevelSequence())
    }
    BeginPlayDrinksLevelSequence() {
        this.IsJump = !0, this.jhC(this.CupActor, !1), this.SimpleSequenceActor.PlayToMark("B", void 0, void 0,
            new RefCompDefine_1.PlayRateStruct, !0)
    }
    BeginPlayBatchingLevelSequence() {
        this.IsJump = !0;
        var i = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData(),
            t = i.Batching && 0 < i.Batching.length ? "E" : "F";
        this.NeedBatching = void 0 !== i.Batching && 0 < i.Batching.length, this.SimpleSequenceActor.PlayToMark(t,
            void 0, void 0, new RefCompDefine_1.PlayRateStruct, !0)
    }
    OnBackToBeforeOrnament() {
        this.IgnorePause = !0, this.jhC(this.CupActor, !1), this.SimpleSequenceActor.PlayToMark("B", void 0, void 0,
            new RefCompDefine_1.PlayRateStruct, !0)
    }
    OnSetOrnament(i, t, e, s = !0) {
        var h;
        i !== this.CurOrnament && (e = e ?? this.CupActor, this.CurOrnament = i, h = ConfigManager_1.ConfigManager
            .DrinksConfig.GetOrnament(i), e.DrinkOrnament_Tag = h.MeshTagId, 0 < (i = (h = ConfigManager_1
                    .ConfigManager.DrinksConfig.GetOrnament(i))
                .Scale.get(t)) && (e.DrinkOrnament_Scale = i / 100), i = h.Location.get(t), this
            .OrnamentLocation.X = i.ArrayInt[0] / 100, this.OrnamentLocation.Y = i.ArrayInt[1] / 100, this
            .OrnamentLocation.Z = i.ArrayInt[2] / 100, e.DrinkOrnament_Location = this.OrnamentLocation
            .ToUeVectorOld(), i = h.Rotation.get(t), this.OrnamentRotation.Roll = i.ArrayInt[0] / 100, this
            .OrnamentRotation.Pitch = i.ArrayInt[1] / 100, this.OrnamentRotation.Yaw = i.ArrayInt[2] / 100, e
            .DrinkOrnament_Rotation = this.OrnamentRotation.ToUeRotator(), s) && e.UpdateGobletLiguid()
    }
    UpdateBatchingOnWater(i, t, e) {
        var s;
        1 <= t.length && 0 !== t[0] ? (s = ConfigManager_1.ConfigManager.DrinksConfig.GetBatching(t[0]), i
                .DrinksBatching_Tag01 = s.MeshTagId, i.DrinksBatching_Scale01 = s.ScaleMap.get(e) / 100, i
                .DrinkBatchPosHeighScale = s.HeighScaleMap.get(e) / 100, i.DrinkBatchPosScale = s.PosScaleMap.get(
                e) / 100, s = s.PosOnLiquid1.get(e), this.BatchingLocation.X = s.ArrayInt[0] / 100, this
                .BatchingLocation.Y = s.ArrayInt[1] / 100, this.BatchingLocation.Z = s.ArrayInt[2] / 100, i
                .DrinkBatchPosOnLiquid01 = this.BatchingLocation.ToUeVectorOld()) : i.DrinksBatching_Tag01 = 0, 2 <=
            t.length && 0 !== t[1] ? (s = ConfigManager_1.ConfigManager.DrinksConfig.GetBatching(t[1]), i
                .DrinksBatching_Tag02 = s.MeshTagId, i.DrinksBatching_Scale02 = s.ScaleMap.get(e) / 100, t = s
                .PosOnLiquid2.get(e), this.BatchingLocation.X = t.ArrayInt[0] / 100, this.BatchingLocation.Y = t
                .ArrayInt[1] / 100, this.BatchingLocation.Z = t.ArrayInt[2] / 100, i.DrinkBatchPosOnLiquid02 = this
                .BatchingLocation.ToUeVectorOld()) : i.DrinksBatching_Tag02 = 0
    }
    Destroy(i = !1) {
        this.DestroySeq(), this.DestroyCup(), i && this.UpdateCupActor(void 0, 0)
    }
    DestroySeq() {
        this.SimpleSequenceActor?.Clear(), this.SimpleSequenceActor = void 0
    }
    DestroyCup() {
        this.CupActor = void 0
    }
    PlayStepEndSequence() {
        var i = ModelManager_1.ModelManager.DrinksModel.GetCurStep();
        i <= 1 ? this.PlayDrinksBaseSeq() : 2 === i && this.PlayBatchingSeq()
    }
    PlayDrinksBaseSeq() {
        var i = ModelManager_1.ModelManager.DrinksModel,
            t = i.GetCurStep(),
            e = i.GetCurrentPlayData(),
            e = 1 === t ? e.DrinkBase[1] : e.DrinkBase[0],
            i = i.GetDrinksByBaseId(e)
            .GetAllBaseId(),
            e = i.indexOf(e),
            s = ConfigManager_1.ConfigManager.DrinksConfig.GetQTESeqTime() / CommonDefine_1.THOUSAND;
        let h = "";
        t = 0 === t ? "empty" : "half";
        let r = "";
        r = 0 === e ? (h = "C", this.CupActor.Liquid_Time = s, "01") : 2 === e || 2 === i.length ? (this.CupActor
            .Liquid_Time = 3 * s, h = "E", "03") : (this.CupActor.Liquid_Time = 2 * s, h = "D", "02");
        e = StringUtils_1.StringUtils.Format(DRINK_EVENT, t, r);
        AudioSystem_1.AudioSystem.PostEvent(e), this.mvg(), this.SimpleSequenceActor.PlayToMark(h, void 0, void 0,
            new RefCompDefine_1.PlayRateStruct, !1)
    }
    PlayBatchingSeq() {
        this.NeedBatching ? (this.NeedBatching = !1, this.fvg(this.CupActor), AudioSystem_1.AudioSystem.PostEvent(
            "play_ui_springfestival_mixwine_drop"), this.SimpleSequenceActor.PlayToMark("F", void 0, void 0,
            new RefCompDefine_1.PlayRateStruct, !1), this.IsBatchingEnd = !0) : (ControllerHolder_1
            .ControllerHolder.BlackScreenController.AddBlackScreen("Start", "DrinksShake"), this.IgnorePause = !
            0, EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequenceStarted, this.l2g),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlotSequenceEnd, this.vCg), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.PlotViewChange, this.F9g), ControllerHolder_1
            .ControllerHolder.FlowController.StartFlow("剧情_调饮料a级摇雪克杯演出", 1, 1))
    }
    PlayShowDrinks() {
        this.IsJump = !1, UiCameraAnimationController_1.UiCameraAnimationController.ExitUiCameraMode(), this
            .SimpleSequenceActor.PlayToMark("H", void 0, void 0, new RefCompDefine_1.PlayRateStruct, !1),
            TimerSystem_1.TimerSystem.Delay(() => {
                var i = ControllerHolder_1.ControllerHolder.CameraController.MainModel.SceneCamera
                    ?.DisplayComponent?.CurSceneSubCamera;
                this.SceneCamera = i?.Camera
            }, 200)
    }
    OnMixShowEnd() {
        if (UiCameraAnimationController_1.UiCameraAnimationController.EnterUiCameraMode(), this.SceneCamera) {
            const i = ModelManager_1.ModelManager.DrinksModel.GetProxy();
            i.SetShakeCamera(this.SceneCamera)
        }
        this.SceneCamera = void 0;
        const i = ModelManager_1.ModelManager.DrinksModel.GetProxy();
        i.OnFinishMixingEnd()
    }
    mvg() {
        var i = ModelManager_1.ModelManager.DrinksModel,
            t = i.GetCurStep(),
            i = i.GetCurrentPlayData(),
            t = 0 === t ? i.DrinkBase[0] : i.DrinkBase[1],
            i = ConfigManager_1.ConfigManager.DrinksConfig.GetDrinkBase(t),
            t = ModelManager_1.ModelManager.DrinksModel.GetRoleId();
        this.UpdateWaterById(this.CupActor, i.EffectId, [], t, !1)
    }
    UpdateWaterById(i, t, e, s, h = !0, r = !0) {
        var t = ConfigManager_1.ConfigManager.DrinksConfig.GetParam(t),
            n = (i.MainColorPalette = new UE.LinearColor(t.MainColorPalette[0] / MULTI_PARAM, t.MainColorPalette[
                1] / MULTI_PARAM, t.MainColorPalette[2] / MULTI_PARAM, t.MainColorPalette[3] / MULTI_PARAM), (t
                .WaterHighProcessMap.get(s) ?? MULTI_PARAM) / MULTI_PARAM),
            o = (t.WaterMaskCenterOffsetMap.get(s) ?? MULTI_PARAM) / MULTI_PARAM,
            a = (t.WaterMaskWidthMap.get(s) ?? MULTI_PARAM) / MULTI_PARAM;
        i.Water_HighProcess = n, i.WaterMaskCenterOffset = o, i.WaterMaskWidth = a, i.WaterLineColor = new UE
            .LinearColor(t.WaterLineColor[0] / MULTI_PARAM, t.WaterLineColor[1] / MULTI_PARAM, t.WaterLineColor[2] /
                MULTI_PARAM, t.WaterLineColor[3] / MULTI_PARAM), i.WaterColor_High = new UE.LinearColor(t
                .WaterColorHigh[0] / MULTI_PARAM, t.WaterColorHigh[1] / MULTI_PARAM, t.WaterColorHigh[2] /
                MULTI_PARAM, t.WaterColorHigh[3] / MULTI_PARAM), i.WaterColor_Middle = new UE.LinearColor(t
                .WaterColorMiddle[0] / MULTI_PARAM, t.WaterColorMiddle[1] / MULTI_PARAM, t.WaterColorMiddle[2] /
                MULTI_PARAM, t.WaterColorMiddle[3] / MULTI_PARAM), i.WaterColor_Down = new UE.LinearColor(t
                .WaterColorDown[0] / MULTI_PARAM, t.WaterColorDown[1] / MULTI_PARAM, t.WaterColorDown[2] /
                MULTI_PARAM, t.WaterColorDown[3] / MULTI_PARAM), i.UPColor_Add = new UE.LinearColor(t.UpColorAdd[
                0] / MULTI_PARAM, t.UpColorAdd[1] / MULTI_PARAM, t.UpColorAdd[2] / MULTI_PARAM, t.UpColorAdd[3] /
                MULTI_PARAM), i.UpLighColor = new UE.LinearColor(t.UpLightColor[0] / MULTI_PARAM, t.UpLightColor[
                1] / MULTI_PARAM, t.UpLightColor[2] / MULTI_PARAM, t.UpLightColor[3] / MULTI_PARAM), i
            .WaterColor_MidHighProcess = t.ColorMidHighProcess / MULTI_PARAM, i.WaterColor_MidHighWidth = t
            .ColorMidHighWidth / MULTI_PARAM, i.WaterColor_DownMidProcess = t.ColorDownMidProcess / MULTI_PARAM, i
            .WaterColor_DownMidWidth = t.ColorDownMidWidth / MULTI_PARAM, i.UpLightMask_Process = t
            .UpLightMaskProcess / MULTI_PARAM, i.WaterRoughness = t.WaterRoughness / MULTI_PARAM, i.WaterMetallic =
            t.WaterMetallic / MULTI_PARAM, i.FresnelRangeWater = t.FresnelRangeWater / MULTI_PARAM, i
            .FresnelColorAdd = new UE.LinearColor(t.FresnelColorAdd[0] / MULTI_PARAM, t.FresnelColorAdd[1] /
                MULTI_PARAM, t.FresnelColorAdd[2] / MULTI_PARAM, t.FresnelColorAdd[3] / MULTI_PARAM), i
            .RefractIntensity = t.RefractIntensity / MULTI_PARAM, i.BubbleIntensity = t.BubbleIntensity /
            MULTI_PARAM, i.BubbleSpeed = t.BubbleSpeed / MULTI_PARAM, this.UpdateBatchingOnWater(i, e, s), h ? this
            .fvg(i, !1) : (i.DrinksIngredientsFall_Tag01 = 0, i.DrinksIngredientsFall_Tag02 = 0), r && i
            .UpdateGobletLiguid()
    }
    fvg(i, t = !0) {
        var e = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData();
        e.Batching && (i.DrinksIngredientsFall_Tag01 = 0 < e.Batching.length ? ConfigManager_1.ConfigManager
            .DrinksConfig.GetBatching(e.Batching[0])
            .MeshTagId : 0, i.DrinksIngredientsFall_Tag02 = 1 < e.Batching.length ? ConfigManager_1
            .ConfigManager.DrinksConfig.GetBatching(e.Batching[1])
            .MeshTagId : 0, t) && i.UpdateGobletLiguid()
    }
    UpdateCupActor(a, _, M = !1) {
        const l = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("Cups"), 0);
        if (l)
            if (a) {
                this.UpdateCupLocationOrigin(l, _);
                let i = "";
                for (const t of ConfigManager_1.ConfigManager.DrinksConfig.GetAllInvite()) t.RoleId === _ && (i = t
                    .CupMesh);
                ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.SkeletalMesh, i => {
                    if (ObjectUtils_1.ObjectUtils.IsValid(i)) {
                        var t = l.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
                        if (t) {
                            t.SetSkeletalMesh(i), t.SetVisibility(!0), t.SetHiddenInGame(!1), l
                                .SetActorHiddenInGame(!1);
                            var e = l.GetComponentsByTag(UE.NiagaraComponent.StaticClass(), FNameUtil_1
                                    .FNameUtil.GetDynamicFName("CupVisible")),
                                s = e.Num();
                            for (let i = 0; i < s; i++) e.Get(i)
                                .SetHiddenInGame(!1);
                            var h = l.GetComponentsByTag(UE.NiagaraComponent.StaticClass(), FNameUtil_1
                                    .FNameUtil.GetDynamicFName("CupInvisible")),
                                r = h.Num();
                            for (let i = 0; i < r; i++) h.Get(i)
                                .SetHiddenInGame(!0);
                            var i = ModelManager_1.ModelManager.DrinksModel.GetMixConfig(a.DrinkBase),
                                n = [];
                            if (a.Batching)
                                for (const o of a.Batching) n.push(o);
                            this.UpdateWaterById(l, i.EffectId, n, _, M, !1), this.OnSetOrnament(a.Ornament,
                                _, l, !1), l.Water_HighProcess_Seq = 0, l.UpdateGobletLiguid()
                        }
                    }
                }, 100)
            } else l.SetActorHiddenInGame(!0)
    }
    OnEndingPlotBegin() {
        var i = ModelManager_1.ModelManager.DrinksModel.GetCurrentPlayData()
            .RequireId;
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnSpringManorGameplayFinish, 0, i), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnBlackFadeScreenStart, this.HoC)
    }
    UpdateCupMontageLocation(i, t) {
        var e, t = `Cups_${i}_` + stateMap.get(t),
            t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(t), 0),
            s = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("Cups"), 0);
        t && s && (e = t.D_K2_GetActorLocation(), t = t.K2_GetActorRotation(), i = ConfigManager_1.ConfigManager
            .DrinksConfig.GetInviteConfigByRole(i), e.Z += i.CupZOffset / CommonDefine_1.THOUSAND, s
            .D_K2_SetActorLocation(e, !1, void 0, !1), s.K2_SetActorRotation(t, !1), s.UpdateGobletLiguid())
    }
    jhC(i, t) {
        i.Water_HighProcess_Seq = t ? 0 : -1, i.UpdateGobletLiguid()
    }
    HideNpc() {
        for (const t of ConfigManager_1.ConfigManager.DrinksConfig.GetNeedHideNpcId()) {
            var i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
            i?.Valid && i.Entity && i.Entity.GetComponent(0)
                .GetVisible() && (this.NpcEntitySet.add(t), ControllerHolder_1.ControllerHolder.CreatureController
                    .SetEntityEnable(i.Entity, !1, "[Drinks] 清场NPC"))
        }
    }
    ShowNpc() {
        for (const t of this.NpcEntitySet) {
            var i = ModelManager_1.ModelManager.CreatureModel.GetEntityByPbDataId(t);
            i?.Valid && i.Entity && ControllerHolder_1.ControllerHolder.CreatureController.SetEntityEnable(i.Entity,
                !0, "[Drinks] 清场NPC")
        }
        this.NpcEntitySet.clear()
    }
    CacheCurrentCupState() {
        var i, t = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("Cups"), 0);
        t ? (this.IsShowing = !t.bHidden, this.IsShowing && (this.CurOrnament = -1, i = t.D_K2_GetActorLocation(),
            this.CacheLocation.FromUeVector(i), this.CacheRotation.FromUeRotator(t.K2_GetActorRotation()),
            this.CacheMainColorPalette = this.W4g(t.MainColorPalette), this.CacheWaterHighProcess = t
            .Water_HighProcess, this.CacheWaterCenterOffset = t.WaterMaskCenterOffset, this
            .CacheWaterMaskWidth = t.WaterMaskWidth, this.CacheWaterLineColor = this.W4g(t.WaterLineColor),
            this.CacheWaterColorHigh = this.W4g(t.WaterColor_High), this.CacheWaterColorMiddle = this.W4g(t
                .WaterColor_Middle), this.CacheWaterColorDown = this.W4g(t.WaterColor_Down), this
            .CacheUpColorAdd = this.W4g(t.UPColor_Add), this.CacheUpLightColor = this.W4g(t.UpLighColor),
            this.CacheColorMidHighProcess = t.WaterColor_MidHighProcess, this.CacheColorMidHighWidth = t
            .WaterColor_MidHighWidth, this.CacheColorDownMidProcess = t.WaterColor_DownMidProcess, this
            .CacheColorDownMidWidth = t.WaterColor_DownMidWidth, this.CacheUpLightMaskProcess = t
            .UpLightMask_Process, this.CacheWaterRoughness = t.WaterRoughness, this.CacheWaterMetallic = t
            .WaterMetallic, this.CacheFresnelRangeWater = t.FresnelRangeWater, this.CacheFresnelColorAdd =
            this.W4g(t.FresnelColorAdd), this.CacheRefractIntensity = t.RefractIntensity, this
            .CacheBubbleIntensity = t.BubbleIntensity, this.CacheBubbleSpeed = t.BubbleSpeed, this
            .CacheBatchingTag = [t.DrinksBatching_Tag01, t.DrinksBatching_Tag02], this
            .CacheBatchPosHeightScale = t.DrinkBatchPosHeighScale, this.CacheOrnamentScale = t
            .DrinkOrnament_Scale, this.CacheOrnamentLocation.FromUeVector(t.DrinkOrnament_Location), this
            .CacheOrnamentRotation.FromUeRotator(t.DrinkOrnament_Rotation), this.CacheBatchingScale1 = t
            .DrinksBatching_Scale01, this.CacheBatchingScale2 = t.DrinksBatching_Scale02, this
            .CacheBatchPosScale = t.DrinkBatchPosScale, this.CacheBatchPos1.FromUeVector(t
                .DrinkBatchPosOnLiquid01), this.CacheBatchPos2.FromUeVector(t.DrinkBatchPosOnLiquid02), this
            .CacheOrnamentTag = t.DrinkOrnament_Tag, this.CacheBatching01 = t.DrinksBatching_Tag01, this
            .CacheBatching02 = t.DrinksBatching_Tag02)) : this.IsShowing = !1
    }
    W4g(i) {
        return [i.R, i.G, i.B, i.A]
    }
    ApplyCurrentCupState() {
        if (this.IsShowing) {
            const n = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("Cups"),
            0);
            if (n) {
                let i = "";
                for (const t of ConfigManager_1.ConfigManager.DrinksConfig.GetAllInvite()) t.RoleId === this
                    .CacheRoleId && (i = t.CupMesh);
                ResourceSystem_1.ResourceSystem.LoadAsync(i, UE.SkeletalMesh, i => {
                    if (ObjectUtils_1.ObjectUtils.IsValid(i)) {
                        var t = n.GetComponentByClass(UE.SkeletalMeshComponent.StaticClass());
                        if (t) {
                            t.SetSkeletalMesh(i), t.SetVisibility(!0), t.SetHiddenInGame(!1), n
                                .SetActorHiddenInGame(!1);
                            var e = n.GetComponentsByTag(UE.NiagaraComponent.StaticClass(), FNameUtil_1
                                    .FNameUtil.GetDynamicFName("CupVisible")),
                                s = e.Num();
                            for (let i = 0; i < s; i++) e.Get(i)
                                .SetHiddenInGame(!1);
                            var h = n.GetComponentsByTag(UE.NiagaraComponent.StaticClass(), FNameUtil_1
                                    .FNameUtil.GetDynamicFName("CupInvisible")),
                                r = h.Num();
                            for (let i = 0; i < r; i++) h.Get(i)
                                .SetHiddenInGame(!0);
                            n.D_K2_SetActorLocation(this.CacheLocation.ToUeVector(), !1, void 0, !1), n
                                .K2_SetActorRotation(this.CacheRotation.ToUeRotator(), !1), n
                                .MainColorPalette = new UE.LinearColor(this.CacheMainColorPalette[0], this
                                    .CacheMainColorPalette[1], this.CacheMainColorPalette[2], this
                                    .CacheMainColorPalette[3]), n.Water_HighProcess = this
                                .CacheWaterHighProcess, n.WaterMaskCenterOffset = this
                                .CacheWaterCenterOffset, n.WaterMaskWidth = this.CacheWaterMaskWidth, n
                                .WaterLineColor = new UE.LinearColor(this.CacheWaterLineColor[0], this
                                    .CacheWaterLineColor[1], this.CacheWaterLineColor[2], this
                                    .CacheWaterLineColor[3]), n.WaterColor_High = new UE.LinearColor(this
                                    .CacheWaterColorHigh[0], this.CacheWaterColorHigh[1], this
                                    .CacheWaterColorHigh[2], this.CacheWaterColorHigh[3]), n
                                .WaterColor_Middle = new UE.LinearColor(this.CacheWaterColorMiddle[0], this
                                    .CacheWaterColorMiddle[1], this.CacheWaterColorMiddle[2], this
                                    .CacheWaterColorMiddle[3]), n.WaterColor_Down = new UE.LinearColor(this
                                    .CacheWaterColorDown[0], this.CacheWaterColorDown[1], this
                                    .CacheWaterColorDown[2], this.CacheWaterColorDown[3]), n.UPColor_Add =
                                new UE.LinearColor(this.CacheUpColorAdd[0], this.CacheUpColorAdd[1], this
                                    .CacheUpColorAdd[2], this.CacheUpColorAdd[3]), n.UpLighColor = new UE
                                .LinearColor(this.CacheUpLightColor[0], this.CacheUpLightColor[1], this
                                    .CacheUpLightColor[2], this.CacheUpLightColor[3]), n
                                .WaterColor_MidHighProcess = this.CacheColorMidHighProcess, n
                                .WaterColor_MidHighWidth = this.CacheColorMidHighWidth, n
                                .WaterColor_DownMidProcess = this.CacheColorDownMidProcess, n
                                .WaterColor_DownMidWidth = this.CacheColorDownMidWidth, n
                                .UpLightMask_Process = this.CacheUpLightMaskProcess, n.WaterRoughness = this
                                .CacheWaterRoughness, n.WaterMetallic = this.CacheWaterMetallic, n
                                .FresnelRangeWater = this.CacheFresnelRangeWater, n.FresnelColorAdd = new UE
                                .LinearColor(this.CacheFresnelColorAdd[0], this.CacheFresnelColorAdd[1],
                                    this.CacheFresnelColorAdd[2], this.CacheFresnelColorAdd[3]), n
                                .RefractIntensity = this.CacheRefractIntensity, n.BubbleIntensity = this
                                .CacheBubbleIntensity, n.BubbleSpeed = this.CacheBubbleSpeed, n
                                .DrinksBatching_Tag01 = this.CacheBatchingTag[0], n.DrinksBatching_Tag02 =
                                this.CacheBatchingTag[1], n.DrinkBatchPosHeighScale = this
                                .CacheBatchPosHeightScale, n.DrinkOrnament_Scale = this.CacheOrnamentScale,
                                n.DrinkOrnament_Location = this.CacheOrnamentLocation.ToUeVectorOld(), n
                                .DrinkOrnament_Rotation = this.CacheOrnamentRotation.ToUeRotator(), n
                                .DrinksBatching_Scale01 = this.CacheBatchingScale1, n
                                .DrinksBatching_Scale02 = this.CacheBatchingScale2, n.DrinkBatchPosScale =
                                this.CacheBatchPosScale, n.DrinkBatchPosOnLiquid01 = this.CacheBatchPos1
                                .ToUeVectorOld(), n.DrinkBatchPosOnLiquid02 = this.CacheBatchPos2
                                .ToUeVectorOld(), n.DrinkOrnament_Tag = this.CacheOrnamentTag, n
                                .DrinksBatching_Tag01 = this.CacheBatching01, n.DrinksBatching_Tag02 = this
                                .CacheBatching02, n.UpdateGobletLiguid()
                        }
                    }
                }, 100)
            }
        } else this.UpdateCupActor(void 0, 0)
    }
}
exports.DrinksSceneController = DrinksSceneController;
//# sourceMappingURL=DrinksSceneController.js.map
