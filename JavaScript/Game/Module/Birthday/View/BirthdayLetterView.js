"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BirthdayLetterView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CommonDefine_1 = require("../../../../Core/Define/CommonDefine"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    BirthDayByYear_1 = require("../../../../Core/Define/ConfigQuery/BirthDayByYear"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    RoleBirthdayById_1 = require("../../../../Core/Define/ConfigQuery/RoleBirthdayById"),
    RoleInfoById_1 = require("../../../../Core/Define/ConfigQuery/RoleInfoById"),
    Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    UiLayerType_1 = require("../../../Ui/Define/UiLayerType"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ItemRewardController_1 = require("../../ItemReward/ItemRewardController"),
    RewardItemData_1 = require("../../ItemReward/RewardData/RewardItemData"),
    PhotographController_1 = require("../../Photograph/PhotographController"),
    RoleController_1 = require("../../RoleUi/RoleController"),
    RoleDefine_1 = require("../../RoleUi/RoleDefine"),
    SplashScreenController_1 = require("../../SplashScreen/SplashScreenController"),
    UiCameraAnimationManager_1 = require("../../UiCameraAnimation/UiCameraAnimationManager"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    BirthdayController_1 = require("../BirthdayController"),
    BirthdayDefine_1 = require("../BirthdayDefine"),
    BirthdayRewardItem_1 = require("./BirthdayRewardItem"),
    HEIGHT_PER_LINE = 60;
class BirthdayLetterView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.UI1 = void 0, this.xVi = void 0, this.dFe = 0, this.DI1 = 0, this.BI1 = !0,
            this.kI1 = "", this.OI1 = "", this.x4e = !1, this.Jkt = 0, this.Zge = 0, this.QYt = void 0, this
            .XYt = void 0, this.GZi = void 0, this.NZi = void 0, this.uqm = 0, this.A11 = 0, this.wK1 = 0, this
            .QI1 = void 0, this.JGe = () => new BirthdayRewardItem_1.BirthdayRewardItem, this.Awe = () => {
                var e;
                0 !== this.A11 && TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.A11 < this.wK1 || (this.A11 =
                    TimeUtil_1.TimeUtil.GetServerTimeStamp(), this.BI1 ? (UiCameraAnimationManager_1
                        .UiCameraAnimationManager.PushCameraHandleByHandleName(this.kI1), (this.xVi.Model
                            ?.CheckGetComponent(18))
                        ?.SetState(3), this.PlaySequence("WindowClose"), this.BI1 = !1) : ((e =
                            new ConfirmBoxDefine_1.ConfirmBoxDataNew(ModelManager_1.ModelManager
                                .BirthdayModel.GetLetterExitConfirmId(this.QI1.Year)))
                        .FunctionMap.set(2, () => {
                            this.CloseBirthdayLetterView()
                        }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)))
            }, this.GI1 = () => {
                0 !== this.A11 && TimeUtil_1.TimeUtil.GetServerTimeStamp() - this.A11 < this.wK1 || (this.A11 =
                    TimeUtil_1.TimeUtil.GetServerTimeStamp(), this.FI1(), this.PlaySequence("WindowOpen"))
            }, this.NI1 = () => {
                PhotographController_1.PhotographController.ScreenShot({
                    ScreenShot: !0,
                    PrepareFullScreenShot: !1,
                    IsHiddenBattleView: !0,
                    HandBookPhotoData: void 0,
                    GachaData: void 0,
                    FragmentMemory: void 0,
                    RoleSkinData: void 0,
                    ShareId: 7
                })
            }, this.ODo = () => {
                UiManager_1.UiManager.OpenViewWithLayer("BirthdayRoleSelectView", UiLayerType_1.ELayerType.Pop,
                    new BirthdayDefine_1.BirthdayInfo(2, this.DI1))
            }, this.Do1 = () => {
                this.XYt.Stop(), this.QYt.SetSelectorOffset(0)
            }, this.cqm = e => {
                this.dFe = e;
                let i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.dFe)
                    ?.GetRoleSkinId();
                i = i || RoleInfoById_1.configRoleInfoById.GetConfig(this.dFe)
                    .SkinId, RoleController_1.RoleController.OnSelectedRoleChangeByConfig(e, i), this
                    .PlaySequence("WindowOpen"), this.OnBeforeShow(), this.GetScrollViewWithScrollbar(12)
                    ?.SetScrollValue(Vector2D_1.Vector2D.ZeroVector)
            }
    }
    GetExtraResourceId(e) {
        return e ? ModelManager_1.ModelManager.BirthdayModel.GetLetterViewResource(e.Year) : ""
    }
    OnGetLoopAudioEvent() {
        var e = this.OpenParam;
        return !e || (e = ModelManager_1.ModelManager.BirthdayModel.GetLetterViewBgm(e.Year), StringUtils_1
            .StringUtils.IsBlank(e)) ? super.OnGetLoopAudioEvent() : e
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIScrollViewWithScrollbarComponent],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIButtonComponent],
            [11, UE.UISizeControlByOther],
            [12, UE.UIScrollViewWithScrollbarComponent]
        ], this.BtnBindInfo = [
            [0, this.Awe],
            [4, this.GI1],
            [3, this.NI1],
            [10, this.ODo]
        ]
    }
    async OnBeforeStartAsync() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnBirthRoleChange, this.cqm);
        var e = this.OpenParam;
        this.QI1 = e, this.dFe = e.RoleId, this.DI1 = e.Year;
        let i = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(this.dFe)
            ?.GetRoleSkinId();
        i = i || RoleInfoById_1.configRoleInfoById.GetConfig(this.dFe)
            .SkinId, this.xVi = await RoleController_1.RoleController.LoadUiSceneRoleActorByConfigIdAsync(1,
                this.dFe, i), this.UI1 = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(7), this.JGe)
    }
    OnBeforeShow() {
        this.x4e = BirthdayController_1.BirthdayController.TryBirthDayRewardRequest(this.DI1);
        var e, i, t = ModelManager_1.ModelManager.BirthdayModel.GetSelectedRoleId(this.DI1),
            t = (0 !== this.QI1.TriggerType && void 0 !== t && 0 !== t || BirthdayController_1
                .BirthdayController.TrySelectBirthDayCardRoleRequest(this.dFe, this.DI1), this.VI1(),
                RoleBirthdayById_1.configRoleBirthdayById.GetConfig(this.dFe));
        t && (this.wK1 = CommonParamById_1.configCommonParamById.GetIntConfig("BirthdayEnvelopeInterval"), this
            .kI1 = t.SceneCameraId, this.OI1 = t.CardCameraId, AudioSystem_1.AudioSystem.SetState(
                RoleDefine_1.ROLE_MUTE_NATURE_AUDIO_GROUP, "mute"), i = MultiTextLang_1.configMultiTextLang
            .GetLocalTextNew(ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(this.dFe)
                .Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "BirthdayLetterTitle", i),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t.CardTextKey), e = (i = ModelManager_1
                .ModelManager.BirthdayModel.GetBirthdayDate(this.DI1))
            .getMonth() + 1, i = i.getDate(), e = ConfigManager_1.ConfigManager.PersonalConfig
            .GetBirthLocalText(e, 1), i = ConfigManager_1.ConfigManager.PersonalConfig.GetBirthLocalText(i,
                0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), "BirthdayLetterTime", this.DI1, e,
                i), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t.CardTextKey), e =
            BirthDayByYear_1.configBirthDayByYear.GetConfig(this.DI1), this.Jkt = e.BirthDayReward, i =
            ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.Jkt), this.UI1
            .RefreshByData(i), this.Zge = AudioSystem_1.AudioSystem.PostEvent(t.VoiceEvent, void 0, {
                CallbackMask: 9,
                CallbackHandler: (e, i) => {
                    3 === e && (this.gCt(i.Duration / CommonDefine_1.MILLIONSECOND_PER_SECOND), this
                        .FI1(), this.GetUiSizeControlByOther(11)
                        .MinHeight = Math.ceil(this.GetScrollViewWithScrollbar(12)
                            .RootUIComp.Height / HEIGHT_PER_LINE) * HEIGHT_PER_LINE)
                }
            }))
    }
    VI1() {
        (this.xVi.Model?.CheckGetComponent(1))
        ?.SetTransformByTag("RoleCase")
    }
    FI1() {
        UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(this.OI1), (this.xVi
                .Model?.CheckGetComponent(18))
            ?.SetState(7), this.BI1 = !0
    }
    gCt(e) {
        this.QYt = this.GetText(6)
            .GetOwner()
            .GetComponentByClass(UE.UIEffectTextAnimation.StaticClass()), this.XYt = this.GetText(6)
            .GetOwner()
            .GetComponentByClass(UE.LGUIPlayTweenComponent.StaticClass()), this.QYt?.SetSelectorOffset(1), this
            .GZi = (0, puerts_1.toManualReleaseDelegate)(this.Do1), this.NZi = this.XYt.GetPlayTween()
            .RegisterOnComplete(this.GZi), this.uqm = e, this.GetText(6)
            .SetUIActive(!1), this.P9e()
    }
    P9e() {
        this.GetText(6)
            .SetUIActive(!0), this.XYt && (this.QYt.SetSelectorOffset(1), this.XYt.GetPlayTween()
                .duration = this.uqm + ModelManager_1.ModelManager.BirthdayModel.GetPlayTimeOffset(), this.XYt
                .Play())
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnBirthRoleChange, this.cqm), this.NZi && (
                this.XYt?.GetPlayTween()
                ?.UnregisterOnComplete(this.NZi), this.NZi = void 0), (0, puerts_1.releaseManualReleaseDelegate)
            (this.Do1), this.GZi = void 0, this.xVi && (UiSceneManager_1.UiSceneManager
                .DestroyRoleSystemRoleActor(this.xVi), this.xVi = void 0), AudioSystem_1.AudioSystem.SetState(
                RoleDefine_1.ROLE_MUTE_NATURE_AUDIO_GROUP, "none")
    }
    CloseBirthdayLetterView() {
        if (this.CloseMe(), 0 !== this.Zge && AudioSystem_1.AudioSystem.ExecuteAction(this.Zge, 0), this.x4e) {
            var e, i, t = [];
            for ([e, i] of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(this.Jkt)) {
                var r = new RewardItemData_1.RewardItemData(e.ItemId, i);
                t.push(r)
            }
            ItemRewardController_1.ItemRewardController.OpenCommonRewardView(1009, t, () => {
                SplashScreenController_1.SplashScreenController.FinishCurTask(2)
            })
        } else SplashScreenController_1.SplashScreenController.FinishCurTask(2)
    }
}
exports.BirthdayLetterView = BirthdayLetterView;
//# sourceMappingURL=BirthdayLetterView.js.map
