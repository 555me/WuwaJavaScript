"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoMainView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    NoCircleAttachView_1 = require("../../../../AutoAttach/NoCircleAttachView"),
    QuickRoleSelectView_1 = require("../../../../RoleSelect/QuickRoleSelectView"),
    RoleDefine_1 = require("../../../../RoleUi/RoleDefine"),
    ScrollingTipsController_1 = require("../../../../ScrollingTips/ScrollingTipsController"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    ActivityControllerHolder_1 = require("../../../ActivityControllerHolder"),
    ActivityFunctionalTypeA_1 = require("../../UniversalComponents/Functional/ActivityFunctionalTypeA"),
    FightPhotoLevelGroupItem_1 = require("./Item/FightPhotoLevelGroupItem"),
    FightPhotoLevelItem_1 = require("./Item/FightPhotoLevelItem"),
    FightPhotoRoleItem_1 = require("./Item/FightPhotoRoleItem"),
    FightPhotoTaskTargetItem_1 = require("./Item/FightPhotoTaskTargetItem"),
    TEAM_MAX_NUMBER = 3;
class FightPhotoMainView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.CNe = void 0, this.W9d = void 0, this.Hwl = void 0, this.zAm = [], this
            .B0m = !1, this.hLt = -1, this.lqe = void 0, this.wVl = void 0, this.ELo = void 0, this.GLl =
            void 0, this.IPd = void 0, this.tFe = void 0, this.ILo = (t, i, e) => {
                var h = new FightPhotoLevelGroupItem_1.FightPhotoLevelGroupItem(t);
                return h.CreateByActorAsync(t), h.OnToggleClickCallback = this.Bco, h.OnSelectCallback = this
                    .TPd, h.CheckToggleCanClick = this.RHl, h
            }, this.Bco = (t, i) => {
                this.ELo.IsVelocityMoveState() || void 0 !== i && this.ELo.AttachToIndex(t, !1)
            }, this.TPd = (t, i) => {
                var e; - 1 !== this.hLt && this.hLt !== t && (e = this.hLt > t ? "PageUp" : "PageDown", this
                        .PlaySequence(e)), this.hLt = t, this.ELo.GetCurrentSelectItem()
                    .GetRootItem()
                    .SetHierarchyIndex(this.ELo.GetDataLength() + 1), this.Og(i)
            }, this.RHl = () => !this.ELo.MovingState(), this.c71 = () => {
                var t = new FightPhotoLevelItem_1.FightPhotoLevelItem;
                return t.OnToggleCallBack = this.bPd, t
            }, this.bPd = t => {
                this.PlaySequence("InfoSwitch"), ModelManager_1.ModelManager.InstanceDungeonEntranceModel
                    .SelectInstanceId = t.InstanceId, this.GLl.SelectGridProxyByKey(t), this.RPd(t)
            }, this.wPd = () => {
                return new FightPhotoTaskTargetItem_1.FightPhotoTaskTargetItem
            }, this.uyi = () => {
                var t = new FightPhotoRoleItem_1.FightPhotoRoleItem;
                return t.OnBtnClickCallback = this.LPd, t
            }, this.LPd = t => {
                if (!UiManager_1.UiManager.IsViewOpen("QuickRoleSelectView")) {
                    var i = [];
                    for (const s of this.Hwl.TrialRoleList) {
                        var e = ModelManager_1.ModelManager.RoleModel.GetRoleDataById(s);
                        i.push(e)
                    }
                    for (const r of ModelManager_1.ModelManager.RoleModel.GetRoleList()) 0 !== r.GetRoleId() &&
                        i.push(r);
                    var h = new QuickRoleSelectView_1.QuickRoleSelectViewData(48, this.Hwl.GetRoleIdList(), i);
                    h.OnConfirm = this.N4t, h.CanConfirm = this.Oye, h.IsNeedChangeBtnState = !0, h
                        .YellowTipText = this.M6d(), UiManager_1.UiManager.OpenView("QuickRoleSelectView", h)
                }
            }, this.N4t = t => {
                for (; t.length < TEAM_MAX_NUMBER;) t.push(0);
                this.zAm = t, this.tFe.RefreshByData(this.zAm)
            }, this.Oye = t => {
                if (t.length <= 0) return !1;
                t = t.map(t => {
                    return t > RoleDefine_1.ROBOT_DATA_MIN_ID ? ConfigManager_1.ConfigManager.RoleConfig
                        .GetTrialRoleConfig(t)
                        .ParentId : t
                });
                const i = new Set(t);
                return i.size !== t.length ? (ScrollingTipsController_1.ScrollingTipsController.ShowTipsById(
                    "SameRole"), !1) : !!this.Hwl.IsFinished || this.Hwl.LevelGroupData.TargetRoleIds.every(
                    t => i.has(t))
            }, this.dxl = () => {
                ModelManager_1.ModelManager.GameModeModel.IsMulti ? ScrollingTipsController_1
                    .ScrollingTipsController.ShowTipsByTextId("ErrorCode_600064_Text") : (ModelManager_1
                        .ModelManager.LoadingModel.SetSpecifiedLoadingConfigId(this.Hwl.LoadingId),
                        ActivityControllerHolder_1.ActivityControllerHolder.FightPhotoController
                        .EnterFightPhotoDungeonDirectly(this.CNe.Id, this.Hwl.LevelId, this.Hwl.InstanceId, this
                            .zAm))
            }, this.Q9d = () => {
                this.ELo.GetCurrentSelectItem()
                    .RefreshRedDot()
            }, this.g6e = () => {
                UiManager_1.UiManager.OpenView("FightPhotoRewardView", this.CNe)
            }, this.AMo = () => {
                this.CloseMe()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIHorizontalLayout],
            [13, UE.UIItem],
            [14, UE.UIText],
            [15, UE.UIVerticalLayout],
            [16, UE.UIItem],
            [17, UE.UIHorizontalLayout],
            [18, UE.UIItem],
            [19, UE.UIButtonComponent],
            [20, UE.UIItem],
            [21, UE.UIText],
            [22, UE.UIArtText],
            [23, UE.UIArtText],
            [24, UE.UIArtText],
            [25, UE.UIArtText],
            [26, UE.UIItem],
            [27, UE.UIText],
            [28, UE.UITexture]
        ], this.BtnBindInfo = [
            [19, this.dxl],
            [8, this.g6e]
        ]
    }
    async OnBeforeStartAsync() {
        this.CNe = this.OpenParam;
        var t = [],
            i = this.GetItem(0);
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, t.push(this.lqe.CreateThenShowByActorAsync(i
                .GetOwner())), this.lqe.SetTitle(this.CNe.GetTitle()), this.lqe.SetCloseCallBack(this.AMo), this
            .wVl = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, t.push(this.wVl
                .CreateThenShowByActorAsync(this.GetItem(26)
                    .GetOwner())), await Promise.all(t)
    }
    OnStart() {
        var t = this.GetItem(5),
            i = this.GetItem(6),
            t = (this.ELo = new NoCircleAttachView_1.NoCircleAttachView(t.GetOwner()), this.ELo
                .SetIfNeedFakeItem(!0), this.ELo.CreateItems(this.GetItem(7)
                    .GetOwner(), 0, this.ILo, 1), this.ELo?.SetControllerItem(i), this.GetItem(7)
                .SetUIActive(!1), this.GLl = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(12),
                    this.c71), this.IPd = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(15), this
                    .wPd), this.tFe = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(17), this.uyi),
                this.CNe.GetLevelGroupDataList()),
            i = this.CNe.GetSelectLevelGroupDataIndex();
        this.ELo.ReloadView(t.length, t, i)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRefreshFightPhotoLevelRedDot, this.Q9d)
    }
    OnBeforeShow() {
        ControllerHolder_1.ControllerHolder.SplashScreenController.FinishCurTask(), this.CNe
            .IsNeedShowFightPhotoMainView = !1;
        var t = this.CNe.GetFinishedTaskNum(),
            i = this.CNe.GetTotalTaskNum(),
            e = (this.GetText(21)
                ?.SetText(t + "/" + i), Math.floor(t / 10)),
            e = (this.GetArtText(22)
                ?.SetText(e.toString()), t % 10),
            t = (this.GetArtText(23)
                ?.SetText(e.toString()), Math.floor(i / 10)),
            e = (this.GetArtText(24)
                ?.SetText(t.toString()), i % 10);
        this.GetArtText(25)
            ?.SetText(e.toString()), this.GetItem(20)
            ?.SetUIActive(this.CNe.IsTaskHasRedDot())
    }
    OnAfterShow() {
        this.CNe.IsNeedShowTip && (ScrollingTipsController_1.ScrollingTipsController.ShowTipsByTextId(
            "FightPhotoUnlockNewLevel"), this.CNe.IsNeedShowTip = !1)
    }
    OnTick(t) {
        var i;
        this.W9d && (this.W9d.IsUnLock ? this.B0m || this.Og(this.W9d) : (i = MultiTextLang_1
            .configMultiTextLang.GetLocalTextNew("FightPhotoUnlockTime") ?? "{0}后解锁", i = ModelManager_1
            .ModelManager.ActivityModel.GetRemainTimeText(this.W9d.UnlockTime, i) ?? "", this.GetText(
                27)
            ?.SetText(i)))
    }
    Og(i) {
        this.GetItem(10)
            ?.SetUIActive(!i.IsUnLock), this.GetItem(11)
            ?.SetUIActive(i.IsUnLock), this.GetText(9)
            ?.SetUIActive(i.IsUnLock), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.TargetRoleName),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), i.TargetRoleName), this.W9d && LguiUtil_1
            .LguiUtil.SetLocalTextNew(this.GetText(4), this.W9d.TargetRoleName), this.W9d = i, this.B0m = i
            .IsUnLock, this.GLl.DeselectCurrentGridProxy(), this.GLl.RefreshByData(i.LevelDataList, () => {
                let t = this.CNe.GetCurrentLevelData(!1);
                t ? this.CNe.SetCurrentLevelId(0) : t = i.FirstUnFinishedLevelData, this.GLl
                    .SelectGridProxyByKey(t), ModelManager_1.ModelManager.InstanceDungeonEntranceModel
                    .SelectInstanceId = t.InstanceId, this.RPd(t)
            })
    }
    RPd(t) {
        this.Hwl && (this.SetTextureByPath(this.Hwl.RoleBigTexture, this.GetTexture(28)), this.SetTextureByPath(
                this.Hwl.RoleBigTexture, this.GetTexture(3))), this.Hwl = t, this.SetTextureByPath(t
                .RoleBigTexture, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t
                .Name), this.IPd.RefreshByData(t.TaskTargetText, () => {
                for (const t of this.IPd.GetLayoutItemList()) t.SetIsFinished(this.Hwl.IsFinished)
            }), this.zAm = t.GetRoleIdListIncludeZero(), this.tFe.RefreshByData(this.zAm), this.GetButton(19)
            ?.RootUIComp.SetUIActive(t.IsUnLock), this.wVl?.SetUiActive(t.LevelGroupData.IsUnLock && !t
                .IsUnLock), t.IsUnLock || (t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t
                .PreLevelName), this.wVl?.SetTextByTextId("PrefabTextItem_28127837_Text", t))
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRefreshFightPhotoLevelRedDot, this.Q9d)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.InstanceDungeonEntranceModel.SelectInstanceId = 0
    }
    M6d() {
        var t;
        return this.Hwl.IsFinished ? MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
            "FightPhotoCanSelectAnyRole") ?? "" : (t = this.Hwl.LevelGroupData.TargetRoleName, StringUtils_1
            .StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "FightPhotoSelectTip") ?? "需要选择共鸣者{0}", MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                    t) ?? ""))
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        return "Difficult" === t[0] && (t = this.GLl?.GetItemByIndex(1)) ? [t, t] : void 0
    }
}
exports.FightPhotoMainView = FightPhotoMainView;
//# sourceMappingURL=FightPhotoMainView.js.map
