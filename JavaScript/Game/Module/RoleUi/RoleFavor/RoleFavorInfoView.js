"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleFavorInfoView = void 0;
const UE = require("ue"),
    AudioController_1 = require("../../../../Core/Audio/AudioController"),
    Log_1 = require("../../../../Core/Common/Log"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    GameSettingsDefine_1 = require("../../../GameSettings/GameSettingsDefine"),
    GameSettingsManager_1 = require("../../../GameSettings/GameSettingsManager"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CharacterNameDefines_1 = require("../../../NewWorld/Character/Common/CharacterNameDefines"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    MotionController_1 = require("../../Motion/MotionController"),
    ScrollingTipsController_1 = require("../../ScrollingTips/ScrollingTipsController"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    UiSceneUtils_1 = require("../../UiComponent/UiSceneUtils"),
    UiModelUtil_1 = require("../../UiModel/UiModelUtil"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RoleController_1 = require("../RoleController"),
    RoleFavorContentDataBase_1 = require("./Data/RoleFavorContentDataBase"),
    RoleFavorClassifyItem_1 = require("./RoleFavorClassifyItem"),
    RoleFavorDefine_1 = require("./RoleFavorDefine"),
    RoleFavorUtil_1 = require("./RoleFavorUtil"),
    RoleFavorBaseInfoComponent_1 = require("./View/Component/RoleFavorBaseInfoComponent"),
    RoleFavorDescComponent_1 = require("./View/Component/RoleFavorDescComponent"),
    RoleFavorLockComponent_1 = require("./View/Component/RoleFavorLockComponent"),
    RoleFavorPowerInfoComponent_1 = require("./View/Component/RoleFavorPowerInfoComponent"),
    RoleFavorPreciousItemComponent_1 = require("./View/Component/RoleFavorPreciousItemComponent");
class RoleFavorInfoView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.k_o = void 0, this.Ccd = [], this.F_o = [], this.pcd = void 0, this.H_o =
            void 0, this.j_o = void 0, this.W_o = void 0, this.$Zt = 1, this.K_o = void 0, this.Q_o = void 0,
            this.X_o = void 0, this.$_o = void 0, this.Y_o = void 0, this.J_o = new AudioController_1
            .PlayResult, this.dFe = 0, this.vcd = 0, this.iuo = () => {
                var e = [],
                    i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe)
                    .GetRoleId(),
                    t = ConfigManager_1.ConfigManager.MotionConfig.GetRoleMotionByType(i, 1),
                    o = ConfigManager_1.ConfigManager.MotionConfig.GetRoleMotionByType(i, 2);
                return t && 0 < t.length && (t = (0, RoleFavorDefine_1.createClassifyData)("FavorIdleAction", 2,
                    i, 1), e.push(t)), o && 0 < o.length && (t = (0, RoleFavorDefine_1.createClassifyData)(
                    "FavorFightAction", 2, i, 2), e.push(t)), e
            }, this.ouo = () => {
                var e = [],
                    i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe)
                    .GetRoleId(),
                    t = (0, RoleFavorDefine_1.createClassifyData)("FavorRoleInfo", 1, i, 1),
                    i = (0, RoleFavorDefine_1.createClassifyData)("FavorRoleStory", 1, i, 2);
                return e.push(t, i), e
            }, this.ruo = () => {
                var e = [],
                    i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe)
                    .GetRoleId(),
                    i = (0, RoleFavorDefine_1.createClassifyData)("FavorPreciousItem", 3, i);
                return e.push(i), e
            }, this.nuo = () => {
                var e = [],
                    i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe)
                    .GetRoleId(),
                    t = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorWordConfig(i, 1),
                    o = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorWordConfig(i, 2);
                return t && 0 < t.length && (t = (0, RoleFavorDefine_1.createClassifyData)("FavorNatureVoice",
                    0, i, 1), e.push(t)), o && 0 < o.length && (t = (0, RoleFavorDefine_1
                    .createClassifyData)("FavorFightVoice", 0, i, 2), e.push(t)), e
            }, this.ycd = () => {
                let e = void 0;
                var i = this.GetText(3);
                switch (this.pcd.FavorContentType) {
                    case 3:
                        e = "FavorAction";
                        break;
                    case 1:
                    case 2:
                        e = "FavorExperience";
                        break;
                    case 4:
                        e = "FavorPreciousItem";
                        break;
                    case 0:
                        e = "FavorVoice"
                }
                LguiUtil_1.LguiUtil.SetLocalText(i, e)
            }, this.z_o = () => {
                this.Y_o.SetComponentActive(!1), this.K_o.SetComponentActive(!1), this.Q_o.SetComponentActive(!
                    1), this.X_o.SetComponentActive(!1), this.$_o.SetComponentActive(!1)
            }, this.Z_o = () => {
                var i = this.F_o.length;
                for (let e = 0; e < i; e++) {
                    var t = this.F_o[e],
                        o = t.ContentData?.InstanceId ?? -1;
                    this.pcd.InstanceId === o ? (t.SetToggleState(1), t.SetButtonActive(!0), this.H_o = t) : (t
                        .SetToggleState(0), t.SetButtonActive(!1))
                }
            }, this.t51 = (i, e) => {
                if (this.W_o = e.Voice, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 43, "播放当前点击的语音", [
                        "this.VoicePath", this.W_o
                    ]), "" === this.W_o) Log_1.Log.CheckError() && Log_1.Log.Error("Role", 43, "配置的语音路径为空", [
                    "this.VoicePath", this.W_o
                ]);
                else {
                    const t = this.W_o,
                        o = this.J_o,
                        r = this.$Zt;
                    AudioController_1.AudioController.LoadAndAddCallback(this.W_o, function e() {
                        i.StartPlay(), AudioController_1.AudioController.PostEventByUi(t, o, r, i
                            .CloseAudioDelegate)
                    }, this.J_o)
                }
            }, this.i51 = (o, e) => {
                ResourceSystem_1.ResourceSystem.LoadAsync(e.AniMontage, UE.AnimMontage, e => {
                    var i, t;
                    e?.IsValid() && (t = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()) && (
                        t = t.Model, UiModelUtil_1.UiModelUtil.SetVisible(t, !0), i = (t = t
                            .CheckGetComponent(1))
                        ?.MainMeshComponent) && (o.StartPlay(), (t = t
                        .GetAnimInstanceFromSkeletalMesh(i)) && t.IsValid() ? (t
                        .TryForceEnterLoop(), t.Montage_Play(e), t.OnMontageEnded.Add(o
                            .OnMontageCompleted)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "Role", 43, "获取动画实例失败"))
                }, 100, this.MemoryTag)
            }, this.euo = () => {
                switch (this.vcd) {
                    case 2:
                        this.Ccd = this.iuo();
                        break;
                    case 1:
                        this.Ccd = this.ouo();
                        break;
                    case 3:
                        this.Ccd = this.ruo();
                        break;
                    case 0:
                        this.Ccd = this.nuo()
                }
            }, this.tuo = () => {
                for (const e of this.k_o.GetLayoutItemList())
                    for (const i of e.GetContentItemList()) i.BindToggleFunction(this.Scd), i
                        .BindButtonFunction(this.Mcd), this.F_o.push(i)
            }, this.Scd = (e, i, t) => {
                e && (this.z_o(), this.pcd = i, this.j_o = this.H_o, this.Z_o(), this.OnContentItemToggleClick(
                    t, this.pcd))
            }, this.Mcd = (e, i) => {
                var t = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe),
                    o = t.GetFavorData();
                let r = 0;
                r = 3 === e.FavorContentType ? (t = ModelManager_1.ModelManager.MotionModel.GetRoleMotionState(t
                        .GetRoleId(), e.ConfigId), Number(t)) : o.GetFavorItemState(e.ConfigId, e
                        .FavorContentType), 1 !== e.FavorContentType && 2 !== r || (t = this.Ecd[e
                        .FavorContentType])
                    ?.PlayContent && t.PlayContent(e, i)
            }, this.Icd = () => {
                return new RoleFavorClassifyItem_1.RoleFavorClassifyItem
            }, this.auo = (e, i) => {
                if (e === this.dFe) {
                    for (const t of this.F_o) t.ContentData.ConfigId === i && (t.RefreshContentItem(), this.Scd(
                        !0, t.ContentData, t));
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode("30001")
                }
            }, this.l7i = e => {
                "RoleFavorInfoView" === e.ToHandleData.ViewName && this.GetItem(13)
                    .SetUIActive(!1)
            }, this.I5t = () => {
                var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
                e && RoleController_1.RoleController.SetRoleMorphType(e, 0), this.CloseMe()
            }, this.Ecd = {
                [3]: (0, RoleFavorDefine_1.createContentHandler)(e => {
                    this.Tcd(e)
                }, (e, i) => {
                    this.suo(e, i)
                }),
                1: (0, RoleFavorDefine_1.createContentHandler)(e => {
                    this.bcd(e)
                }),
                2: (0, RoleFavorDefine_1.createContentHandler)(e => {
                    this.Rcd(e)
                }),
                4: (0, RoleFavorDefine_1.createContentHandler)(e => {
                    this.wcd(e)
                }),
                0: (0, RoleFavorDefine_1.createContentHandler)(e => {
                    this.Lcd(e)
                }, (e, i) => {
                    this.Pcd(e, i)
                })
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIDraggableComponent],
            [11, UE.UIText],
            [12, UE.UIItem],
            [13, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.I5t]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.OpenParam,
            e = (this.dFe = e.RoleId, this.vcd = e.FavorTabType, UiSceneUtils_1.UiSceneUtils
                .SetSceneFloorReflection(!0, !0), []);
        this.Y_o = new RoleFavorLockComponent_1.RoleFavorLockComponent, e.push(this.Y_o.CreateByActorAsync(this
                .GetItem(5)
                .GetOwner())), this.K_o = new RoleFavorDescComponent_1.RoleFavorDescComponent, e.push(this.K_o
                .CreateByActorAsync(this.GetItem(6)
                    .GetOwner())), this.Q_o = new RoleFavorBaseInfoComponent_1.RoleFavorBaseInfoComponent, e
            .push(this.Q_o.CreateByActorAsync(this.GetItem(7)
                .GetOwner())), this.X_o = new RoleFavorPowerInfoComponent_1.RoleFavorPowerInfoComponent, e.push(
                this.X_o.CreateByActorAsync(this.GetItem(8)
                    .GetOwner())), this.$_o = new RoleFavorPreciousItemComponent_1
            .RoleFavorPreciousItemComponent, e.push(this.$_o.CreateByActorAsync(this.GetItem(9)
                .GetOwner())), await Promise.all(e), this.ClearVerticalLayout(), this.k_o = new GenericLayout_1
            .GenericLayout(this.GetVerticalLayout(1), this.Icd), this.euo(), await this.k_o.RefreshByDataAsync(
                this.Ccd), this.tuo(), 0 < this.Ccd.length ? this.pcd = this.Ccd[0].GetContentDataByIndex(0) :
            Log_1.Log.CheckError() && Log_1.Log.Error("Role", 78, "好感度分类数据列表为空!", ["角色Id", this.dFe])
    }
    OnBeforeShow() {
        this.GetItem(13)
            .SetUIActive(!0), this.pcd && 4 === this.pcd.FavorContentType && UiSceneManager_1.UiSceneManager
            .HideRoleSystemRoleActor(), this.Og()
    }
    OnAfterHide() {
        this.pcd && 4 === this.pcd.FavorContentType && UiSceneManager_1.UiSceneManager.ShowRoleSystemRoleActor()
    }
    OnBeforeDestroy() {
        this.K_o && (this.K_o.Destroy(), this.K_o = void 0), this.Q_o && (this.Q_o.Destroy(), this.Q_o =
            void 0), this.X_o && (this.X_o.Destroy(), this.X_o = void 0), this.$_o && (this.$_o.Destroy(), this
                .$_o = void 0), this.Y_o && (this.Y_o.Destroy(), this.Y_o = void 0), this.ClearVerticalLayout(),
            this.Ccd = [], this.pcd = void 0, AudioController_1.AudioController.StopEvent(this.J_o)
    }
    Og() {
        this.ycd(), this.z_o(), this.Z_o(), this.pcd ? this.ShowItemByData(this.pcd) : this.ShowDefaultItem()
    }
    GetItemState(e) {
        var i = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe),
            t = i.GetFavorData();
        let o = 0;
        return o = 3 === e.FavorContentType ? (i = ModelManager_1.ModelManager.MotionModel.GetRoleMotionState(i
            .GetRoleId(), e.ConfigId), Number(i)) : t.GetFavorItemState(e.ConfigId, e.FavorContentType)
    }
    D0d(e) {
        var i, t;
        e ? (e = RoleFavorUtil_1.RoleFavorUtil.GetCurLanguageCvName(this.dFe), i = this.GetText(11), t = this
                .GetItem(12), e === StringUtils_1.EMPTY_STRING ? t?.SetUIActive(!1) : (t?.SetUIActive(!0),
                    LguiUtil_1.LguiUtil.SetLocalTextNew(i, e))) : this.GetItem(12)
            ?.SetUIActive(!1)
    }
    ShowDefaultItem() {
        var e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe)
            .GetRoleId(),
            e = ConfigManager_1.ConfigManager.RoleFavorConfig.GetFavorRoleInfoConfig(e),
            e = new RoleFavorContentDataBase_1.RoleFavorRoleInfoContentData(this.dFe, 1, e);
        this.ShowItemByData(e)
    }
    ShowItemByData(e) {
        this.z_o();
        var i = this.GetItemState(e);
        1 !== e.FavorContentType && 2 !== i ? this.HandleLockItemData() : (i = this.Ecd[e.FavorContentType]) &&
            i.ShowItem(e)
    }
    HandleLockItemData() {
        var e = this.pcd.ConfigId,
            i = this.pcd.FavorContentType;
        let t = void 0;
        var o = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(this.dFe),
            r = o.GetFavorData();
        if (3 === i) this.j_o && this.ClearRoleMontage(this.j_o), s = ModelManager_1.ModelManager.MotionModel
            .GetRoleMotionState(o.GetRoleId(), e), 1 === (s = Number(s)) ? MotionController_1.MotionController
            .RequestUnlockMotion(o.GetRoleId(), e) : 0 === s && this.ShowLockItem();
        else {
            switch (i) {
                case 2:
                    t = Protocol_1.Aki.Protocol.l6s.Proto_Story;
                    break;
                case 4:
                    t = Protocol_1.Aki.Protocol.l6s.Proto_Goods;
                    break;
                case 0:
                    t = Protocol_1.Aki.Protocol.l6s.m8n, this.j_o && this.ClearAudio(this.j_o)
            }
            var s = r.GetFavorItemState(this.pcd.ConfigId, i);
            1 === s ? RoleController_1.RoleController.SendRoleFavorUnLockRequest(t, o.GetRoleId(), e) : 0 ===
                s && this.ShowLockItem()
        }
    }
    Tcd(e) {
        this.D0d(!1), this.K_o.SetData(e)
    }
    bcd(e) {
        this.D0d(!0);
        var i = e.FavorExperienceSubType;
        1 === i ? this.Q_o.SetData(e) : 2 === i && this.X_o.SetData(e)
    }
    Rcd(e) {
        this.K_o.SetData(e)
    }
    wcd(e) {
        this.D0d(!1), this.K_o.SetData(e), this.$_o.SetData(e), this.$_o.SetLockState(!1)
    }
    Lcd(e) {
        this.D0d(!0), this.K_o.SetData(e)
    }
    ShowLockItem() {
        var e;
        this.z_o(), this.Y_o.SetData(this.pcd), 4 === this.pcd?.FavorContentType && (e = this.pcd, this.$_o
            .SetData(e), this.$_o.SetLockState(!0))
    }
    ClearVerticalLayout() {
        this.k_o && this.k_o.ClearChildren()
    }
    Pcd(e, i) {
        var t, o;
        0 === i.GetCurVoiceState() ? (this.ClearAudio(i), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 43,
            "关闭当前选项正在播放的语音")) : (this.j_o && 0 === this.j_o.GetCurVoiceState() && (this.ClearAudio(this
                .j_o), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Role", 43, "关闭上个选项播放的语音"), t =
            GameSettingsManager_1.GameSettingsManager.GetCurrentValue(GameSettingsDefine_1.EFunction
                .MASTERVOLUMEFUNCTION), o = GameSettingsManager_1.GameSettingsManager.GetCurrentValue(
                GameSettingsDefine_1.EFunction.VOICEVOLUMEFUNCTION), void 0 === t || 0 === t || void 0 ===
            o || 0 === o ? ScrollingTipsController_1.ScrollingTipsController.ShowTipsById("FavorVolume") : (
                t = e.ConfigData, o = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor(),
                RoleController_1.RoleController.SetRoleMorphType(o, t.Morph), this.t51(i, t)))
    }
    suo(e, i) {
        var t, e = e.ConfigData;
        0 === i.GetCurVoiceState() ? this.ClearRoleMontage(i) : (this.j_o && 0 === this.j_o
        .GetCurVoiceState() && this.ClearRoleMontage(this.j_o), t = UiSceneManager_1.UiSceneManager
            .GetRoleSystemRoleActor(), RoleController_1.RoleController.SetRoleMorphType(t, e.Morph), this
            .i51(i, e))
    }
    ClearAudio(e) {
        AudioController_1.AudioController.StopEvent(this.J_o), e.EndPlay()
    }
    ClearRoleMontage(e) {
        var i = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        i && (i = i.Model, UiModelUtil_1.UiModelUtil.SetVisible(i, !0), i = i.CheckGetComponent(1)
            ?.MainMeshComponent) && ((i = i.GetAnimInstance()
                .GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_BASE))
            .StopSlotAnimation(), e.OnMontageCompleted && i.OnMontageEnded.Remove(e.OnMontageCompleted), e
            .EndPlay())
    }
    OnContentItemToggleClick(e, i) {
        var t = this.GetItemState(i);
        1 !== i.FavorContentType && 2 !== t ? this.HandleLockItemData() : (t = this.Ecd[i.FavorContentType]) &&
            (t.ShowItem(i), t.PlayContent) && t.PlayContent(i, e)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.UnLockRoleFavorItem, this.auo), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnPlayCameraAnimationFinish, this.l7i)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.UnLockRoleFavorItem, this.auo), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnPlayCameraAnimationFinish, this.l7i)
    }
    OnHandleLoadScene() {
        (UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor()
            ?.Model?.CheckGetComponent(1))
        ?.SetTransformByTag("RoleCase")
    }
}
exports.RoleFavorInfoView = RoleFavorInfoView;
//# sourceMappingURL=RoleFavorInfoView.js.map
