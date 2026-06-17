"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleNewJoinView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    FNameUtil_1 = require("../../../../Core/Utils/FNameUtil"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiBehaviorGachaSequence_1 = require("../../../Ui/Base/UiBehaviorGachaSequence"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    BlackScreenController_1 = require("../../BlackScreen/BlackScreenController"),
    GachaDefine_1 = require("../../Gacha/GachaDefine"),
    UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager"),
    SimpleGenericLayout_1 = require("../../Util/Layout/SimpleGenericLayout"),
    RoleController_1 = require("../RoleController");
class RoleNewJoinView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.dFe = 0, this.UiCameraHandleData = void 0, this.eKt = void 0, this.tKt =
            void 0, this.iKt = void 0, this.oKt = void 0, this.exe = void 0, this.hKt = void 0, this.$be =
            void 0, this.FQc = void 0, this.lKt = 0, this.l0o = !1, this.OnSequenceEventByStringParam = i => {
                switch (i) {
                    case "Flash1":
                        this.eKt.NiagaraComponent.ReinitializeSystem();
                        break;
                    case "Flash2":
                        5 === this.lKt ? (this.tKt.SetActorHiddenInGame(!1), this.tKt?.NiagaraComponent
                            .ReinitializeSystem()) : 4 === this.lKt ? (this.iKt.SetActorHiddenInGame(!1),
                            this.iKt?.NiagaraComponent.ReinitializeSystem()) : 3 === this.lKt && (this.oKt
                            .SetActorHiddenInGame(!1), this.oKt?.NiagaraComponent.ReinitializeSystem())
                }
            }, this.CloseViewEvent = () => {
                this.wKt()
            }, this.wKt = () => {
                this.BKt(!0)
            }, this.BKt = i => {
                Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 27, "GachaScene被关闭"), i && (UiManager_1
                    .UiManager.IsViewShow(this.Info.Name) && this.CloseMe(), EventSystem_1.EventSystem.Emit(
                        EventDefine_1.EEventName.AfterCloseGachaScene))
            }, this._0o = () => {
                this.$ne()
            }, this.Cho = () => {
                this.l0o || (this.l0o = !0, this.u0o())
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UITexture],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIText],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [6, this.Cho],
            [7, this._0o]
        ]
    }
    OnBeforeCreate() {
        this.dFe = this.OpenParam, this.lKt = ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(this
                .dFe)
            .QualityId, this.FQc = new UiBehaviorGachaSequence_1.UiBehaviorGachaSequence, this.AddUiBehavior(
                this.FQc)
    }
    async OnCreateAsync() {
        await Promise.all([BlackScreenController_1.BlackScreenController.AddBlackScreenAsync("Start",
            "RoleNewJoinView")])
    }
    async OnBeforeStartAsync() {
        await this.FQc.PreLoadLevelSequence(this.dFe)
    }
    OnStart() {
        this.$be = new SimpleGenericLayout_1.SimpleGenericLayout(this.GetHorizontalLayout(4))
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this
            .OnSequenceEventByStringParam), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
            .CloseGachaSceneView, this.CloseViewEvent)
    }
    OnHandleLoadScene() {
        this.exe = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(
                "SceneCamera1"), 0), this.FQc.BindSceneSequenceCamera(this.exe), this.eKt = UE
            .KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("Flash1"), 0), this
            .tKt = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(
                "BurstGold"), 0), this.iKt = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil
                .GetDynamicFName("BurstPurple"), 0), this.oKt = UE.KuroCollectActorComponent.GetActorWithTag(
                FNameUtil_1.FNameUtil.GetDynamicFName("BurstWhite"), 0), this.hKt = UE.KuroCollectActorComponent
            .GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName("UpdateInteractBP"), 0), this.hKt
            .SetTickableWhenPaused(!0), this.FQc.BindUpdateInteractBp(this.hKt), this.eKt.K2_AttachToActor(this
                .exe, void 0, 2, 2, 2, !1), this.tKt.K2_AttachToActor(this.exe, void 0, 2, 2, 2, !1), this.iKt
            .K2_AttachToActor(this.exe, void 0, 2, 2, 2, !1), this.oKt.K2_AttachToActor(this.exe, void 0, 2, 2,
                2, !1);
        var i = new UE.VectorDouble(200, 0, 0),
            e = new UE.VectorDouble(60, 0, 0),
            t = new UE.Rotator(0, 90, 0);
        this.eKt.D_K2_SetActorRelativeLocation(e, !1, void 0, !1), this.tKt.D_K2_SetActorRelativeLocation(i, !1,
                void 0, !1), this.iKt.D_K2_SetActorRelativeLocation(i, !1, void 0, !1), this.oKt
            .D_K2_SetActorRelativeLocation(i, !1, void 0, !1), this.eKt.K2_SetActorRelativeRotation(t, !1,
                void 0, !1), this.tKt.K2_SetActorRelativeRotation(t, !1, void 0, !1), this.iKt
            .K2_SetActorRelativeRotation(t, !1, void 0, !1), this.oKt.K2_SetActorRelativeRotation(t, !1, void 0,
                !1), this.UiCameraHandleData = UiCameraAnimationManager_1.UiCameraAnimationManager
            .PushCameraHandleByHandleName(GachaDefine_1.GACHA_WEAPON_CAMERA, !0, !0, GachaDefine_1
                .GACHA_BLEND_CAMERA)
    }
    OnAfterShow() {
        this.l0o = !1, this.bl()
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.PlaySequenceEventByStringParam, this
            .OnSequenceEventByStringParam), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName
            .CloseGachaSceneView, this.CloseViewEvent)
    }
    OnBeforeDestroy() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.PopCameraHandle(this.UiCameraHandleData,
            GachaDefine_1.GACHA_BLEND_CAMERA)
    }
    bl() {
        this.yKt(), this.Og(), this.PlayGachaSequence(), this.UiViewSequence.StopPrevSequence(!1), this
            .UiViewSequence.PlaySequence("Show", !0)
    }
    Og() {
        var i, e = this.dFe,
            e = ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(e),
            t = ConfigManager_1.ConfigManager.CommonConfig.GetElementConfig(e.ElementId);
        t && (this.GetTexture(3)
                .SetColor(UE.Color.FromHex(t.ElementColor)), i = this.GetTexture(2), this.SetTextureByPath(t
                    .Icon, i), t = UE.Color.FromHex(t.ElementColor), i.SetColor(t)), this.GetText(0)
            .ShowTextNew(e.Name), this.GetText(5)
            .ShowTextNew(e.Introduction), this.$be.RebuildLayout(this.lKt), BlackScreenController_1
            .BlackScreenController.RemoveBlackScreen("Close", "RoleNewJoinView")
    }
    PlayGachaSequence() {
        var i = new UE.MovieSceneSequencePlaybackSettings;
        i.bRestoreState = !0, i.bPauseAtEnd = !0, this.FQc.SetSequencePlayBackSetting(this.dFe, i), this.FQc
            .PlayRoleSequence(this.dFe), this.RKt()
    }
    RKt() {
        var i = ConfigManager_1.ConfigManager.GachaConfig.GetRoleInfoById(this.dFe);
        1302 === i.Id ? this.hKt?.Yinlin() : 1404 === i.Id ? this.hKt?.Jiyan() : 1203 === i.Id ? this.hKt
            ?.Anke() : 1503 === i.Id ? this.hKt?.Jueyuan() : 1301 === i.Id ? this.hKt?.Kakaluo() : 1603 === i
            .Id ? this.hKt?.Chun() : 1104 === i.Id ? this.hKt?.Awu() : 5 === i.QualityId ? this.hKt
            ?.CharacterGolden() : 4 === i.QualityId && this.hKt?.CharacterPurple()
    }
    yKt() {
        this.tKt.SetActorHiddenInGame(!0), this.iKt.SetActorHiddenInGame(!0), this.oKt.SetActorHiddenInGame(!0),
            this.tKt.NiagaraComponent?.Deactivate(), this.iKt.NiagaraComponent?.Deactivate(), this.oKt
            .NiagaraComponent?.Deactivate()
    }
    $ne() {
        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CloseGachaSceneView)
    }
    async u0o() {
        await BlackScreenController_1.BlackScreenController.AddBlackScreenAsync("Start", "RoleNewJoinView");
        var i = [this.dFe];
        RoleController_1.RoleController.CloseAndOpenRoleMainView(this.Info.Name, 0, this.dFe, i, void 0, () => {
            BlackScreenController_1.BlackScreenController.RemoveBlackScreen("Close", "RoleNewJoinView"),
                this.$ne()
        })
    }
}
exports.RoleNewJoinView = RoleNewJoinView;
//# sourceMappingURL=RoleNewJoinView.js.map
