"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GuessJokerSelectRoleView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivitySmallItemGrid_1 = require("../../../Activity/ActivityContent/UniversalComponents/ActivitySmallItemGrid"),
    ActivityFunctionalTypeA_1 = require(
        "../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    UiCameraAnimationController_1 = require("../../../UiCameraAnimation/UiCameraAnimationController"),
    UiCameraAnimationManager_1 = require("../../../UiCameraAnimation/UiCameraAnimationManager"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    GuessJokerUtils_1 = require("../GuessJokerUtils"),
    GuessJokerHeroSkillItem_1 = require("./Item/GuessJokerHeroSkillItem"),
    GuessJokerSelectRoleItem_1 = require("./Item/GuessJokerSelectRoleItem"),
    UiTimeDilation_1 = require("../../../../Ui/Base/UiTimeDilation");
class GuessJokerSelectRoleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.PopupCaption = void 0, this.tFe = void 0, this.bOe = void 0, this.wVl =
            void 0, this.LOf = void 0, this.d3f = void 0, this.z$f = void 0, this.Bzf = void 0, this.$pt =
            void 0, this.IDg = new Map, this.sXg = !1, this.uyi = () => {
                var e = new GuessJokerSelectRoleItem_1.GuessJokerSelectRoleItem;
                return e.BindClickCallBack(this.m3f), e
            }, this.rOe = () => new ActivitySmallItemGrid_1.ActivitySmallItemGrid, this.ZrC = e => {
                var i = this.IDg.get(e);
                i && (i(), this.IDg.delete(e))
            }, this.m3f = e => {
                this.BXe(e), this.eoC("Switch"), this.f3f()
            }, this.eWf = () => {
                this.Bzf?.CloseDetail()
            }, this.p5t = () => {
                var e, i;
                this.LOf && (e = this.LOf.Level, e = ConfigManager_1.ConfigManager.GuessJokerConfig
                    .GetJokerLevelById(e), (i = ConfigManager_1.ConfigManager.GuessJokerConfig
                        .GetJokerAiConfigByRoleId(e.AiRole)) && ModelManager_1.ModelManager
                    .GuessJokerGamePlayModel.ShowOnlyGuessJokerNpc(i.NpcId), 3 === (i = e.FirstEnterFlow)
                    .length && ControllerHolder_1.ControllerHolder.FlowController.StartFlow(i[0], parseInt(
                        i[1]), parseInt(i[2])), this.sXg = !0, this.CloseMe())
            }, this.JOg = e => {
                e = 1 !== e;
                this.GetItem(19)
                    .SetUIActive(e), this.GetItem(22)
                    .SetUIActive(e), this.GetButton(23)
                    .RootUIComp.SetUIActive(e), this.GetButton(24)
                    .RootUIComp.SetUIActive(e)
            }, this._5e = () => {
                var e = ModelManager_1.ModelManager.GuessJokerGamePlayModel.GetLevelId();
                if (-1 !== e) {
                    e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(e)
                        .AiRole, e = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerAiConfigByRoleId(e);
                    if (void 0 === e) return void this.CloseMe();
                    e = e.NpcId;
                    e && ModelManager_1.ModelManager.GuessJokerGamePlayModel.ShowOnlyGuessJokerNpc(e)
                } else ModelManager_1.ModelManager.GuessJokerGamePlayModel.HideAllGuessJokerNpc();
                UiManager_1.UiManager.ResetToBattleView()
            }, this.j5c = () => {
                if (this.LOf) {
                    const e = this.LOf.Level;
                    ControllerHolder_1.ControllerHolder.GuessJokerController.JokerGuessRewardRequest(e, () => {
                        this.Q8i(e), this.LOf?.RefreshRedDot()
                    })
                }
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIVerticalLayout],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UISprite],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UISprite],
            [9, UE.UITexture],
            [10, UE.UIScrollViewWithScrollbarComponent],
            [11, UE.UIItem],
            [12, UE.UISprite],
            [13, UE.UISprite],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIButtonComponent],
            [18, UE.UIText],
            [19, UE.UIItem],
            [20, UE.UIExtendToggle],
            [21, UE.UIButtonComponent],
            [22, UE.UIItem],
            [23, UE.UIButtonComponent],
            [24, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [14, this.p5t],
            [17, this.eWf],
            [20, this.JOg],
            [21, this.j5c]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [],
            e = (this.PopupCaption = new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.PopupCaption
                .SetCloseCallBack(this._5e), this.$pt = new LevelSequencePlayer_1.LevelSequencePlayer(this
                    .RootItem), this.$pt.BindSequenceCloseEvent(this.ZrC), this.tFe = new GenericLayout_1
                .GenericLayout(this.GetVerticalLayout(1), this.uyi), this.bOe = new GenericScrollViewNew_1
                .GenericScrollViewNew(this.GetScrollViewWithScrollbar(10), this.rOe), this.wVl =
                new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, e.push(this.wVl
                    .CreateThenShowByActorAsync(this.GetItem(15)
                        .GetOwner())), this.Bzf = new GuessJokerHeroSkillItem_1.GuessJokerHeroSkillItem, e.push(
                    this.Bzf.CreateThenShowByActorAsync(this.GetItem(16)
                        .GetOwner())), await Promise.all(e), ModelManager_1.ModelManager.GuessJokerGamePlayModel
                .GetLevelIdList()),
            i = (await this.tFe.RefreshByDataAsync(e), this.OpenParam),
            e = this.tFe.GetLayoutItemList();
        let t = void 0;
        for (const r of e)
            if (r.Level === i) {
                t = r;
                break
            } t = t || e[0], this.BXe(t)
    }
    OnBeforeShow() {
        this.PauseTimeDilation(), UiCameraAnimationManager_1.UiCameraAnimationManager.DisablePlayerActor()
    }
    OnBeforeHide() {
        this.sXg ? this.sXg = !1 : UiCameraAnimationManager_1.UiCameraAnimationManager.EnablePlayerActor(), this
            .ResumeTimeDilation()
    }
    PauseTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("GuessJokerSelectRoleView")
    }
    ResumeTimeDilation() {
        UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag("GuessJokerSelectRoleView")
    }
    PushCameraHandle(e, i, t) {
        this.d3f && UiCameraAnimationController_1.UiCameraAnimationController.PushCameraHandle(this.d3f, i, t)
    }
    PopCameraHandle(e, i, t, r) {
        this.d3f && UiCameraAnimationController_1.UiCameraAnimationController.PopCameraHandle(this.d3f, i, t, r)
    }
    BXe(e) {
        var i, t, r;
        this.LOf !== e && (this.LOf && this.LOf.OnDeselected(), e.OnSelected(), this.LOf = e, r = this.LOf
                .Level, void 0 !== (t = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(r))) &&
            (t = t.AiRole, void 0 !== (i = ConfigManager_1.ConfigManager.GuessJokerConfig
                .GetJokerAiConfigByRoleId(t))) && (this.a5g(r), e.RefreshRedDot(), t = i.SelectRoleCameraId, r =
                GuessJokerUtils_1.GuessJokerUtils.GetCameraNameByCameraId(t), this.d3f = r, this.z$f =
                GuessJokerUtils_1.GuessJokerUtils.GetCameraSettingNameByCameraId(t), this.Q8i(e.Level))
    }
    a5g(e) {
        var i = ModelManager_1.ModelManager.SpringManorModel.ActivityData;
        i && (i = i.GetGuessJokerGameData(e)) && i.Unlock && !i.FirstPass && !(i = LocalStorage_1.LocalStorage
                .GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.GuessJokerUnlockLevelClicked) ?? new Set)
            .has(e) && (i.add(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                .ELocalStoragePlayerKey.GuessJokerUnlockLevelClicked, i), EventSystem_1.EventSystem.Emit(
                EventDefine_1.EEventName.OnGuessJokerRedDotNotify))
    }
    f3f() {
        this.z$f && (Log_1.Log.CheckInfo() && Log_1.Log.Info("GuessJokerCard", 78, "【action】Push Camera：" + this
            .z$f), UiCameraAnimationManager_1.UiCameraAnimationManager.PushCameraHandleByHandleName(this
            .z$f, !0, !0, "1001"))
    }
    Q8i(e) {
        var i = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerLevelById(e),
            t = i.AiRole,
            t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t),
            t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name),
            r = (this.GetText(3)
                .SetText(t), ModelManager_1.ModelManager.SpringManorModel.ActivityData);
        if (r) {
            r = r.GetGuessJokerGameData(e);
            if (r) {
                const n = r.FirstPass;
                var a = r.Unlock,
                    o = r.RewardGet,
                    r = (this.GetItem(5)
                        .SetUIActive(r.PlayerWin), this.GetSprite(12)
                        .SetUIActive(!a || !n), this.GetSprite(13)
                        .SetUIActive(n && o), this.GetButton(21)
                        .RootUIComp.SetUIActive(n && !o), i.AiCardSkill),
                    r = ConfigManager_1.ConfigManager.GuessJokerConfig.GetJokerSkill(r),
                    s = (this.GetText(6)
                        .ShowTextNew(n ? r.SkillName : "GuessJoker_SkillNameLockText"), this.GetText(7)
                        .ShowTextNew(n ? r.SkillDesc : "GuessJoker_SkillDescLockText"), n ?
                        "GuessJoker_RematchConfirmText" : "GuessJoker_ConfirmText"),
                    s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), s, t), this.SetTextureByPath(r
                        .SkillIconPath, this.GetTexture(9)), i.PassReward),
                    t = (this.SVl(s, o), this.GetButton(14)
                        .RootUIComp.SetUIActive(a), a || this.wVl.SetTextByTextId(i.LockText), this.wVl
                        .SetUiActive(!a), LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                            .ELocalStoragePlayerKey.GuessJokerFirstFinishAnim) ?? new Set);
                t.has(e) ? (this.eoC("Unlock", () => {
                    this.GetTexture(9)
                        .SetUIActive(n), this.GetSprite(8)
                        .SetUIActive(!n)
                }), t.delete(e), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.GuessJokerFirstFinishAnim, t)) : (this.GetTexture(9)
                    .SetUIActive(n), this.GetSprite(8)
                    .SetUIActive(!n))
            }
        }
    }
    eoC(e, i) {
        this.$pt?.PlaySequencePurely(e), i && this.IDg.set(e, i)
    }
    SVl(e, i) {
        if (0 === e) this.bOe.SetActive(!1);
        else {
            var t = [];
            for (const a of ConfigManager_1.ConfigManager.RewardConfig.GetDropPackagePreviewItemList(e)) {
                var r = {
                    Item: a,
                    HasClaimed: i
                };
                t.push(r)
            }
            this.bOe.RefreshByData(t), this.bOe.SetActive(0 < t.length)
        }
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        if ("Role" === e[0]) return e = Number(e[1]), (e = this.tFe.GetLayoutItemByIndex(e)
            ?.GuideGetToggleItem()) ? [e, e] : void 0
    }
}
exports.GuessJokerSelectRoleView = GuessJokerSelectRoleView;
//# sourceMappingURL=GuessJokerSelectRoleView.js.map
