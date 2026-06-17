"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.AdamFormationRoleSizeItem = exports.AdamFormationRoleContainer = exports.AdamSmasherFormationView =
    exports.FORMATION_MAX_NUM = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    Vector2D_1 = require("../../../../../../Core/Utils/Math/Vector2D"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../../../Ui/UiLayer"),
    ButtonItem_1 = require("../../../../Common/Button/ButtonItem"),
    FilterSortEntrance_1 = require("../../../../Common/FilterSort/FilterSortEntrance"),
    RoleRobotData_1 = require("../../../../RoleUi/RoleData/RoleRobotData"),
    RoleSpecialRobotData_1 = require("../../../../RoleUi/RoleData/RoleSpecialRobotData"),
    RoleUtils_1 = require("../../../../RoleUi/RoleUtils"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    DynScrollView_1 = require("../../../../Util/ScrollView/DynScrollView"),
    WeeklyRogueRoleGridItem_1 = require("../../../../WeeklyRogue/Components/WeeklyRogueRoleGridItem"),
    WeeklyRogueRolePosItem_1 = require("../../../../WeeklyRogue/Components/WeeklyRogueRolePosItem"),
    CyberPunkController_1 = require("../CyberPunkController"),
    AdamSmasherController_1 = require("./AdamSmasherController");
exports.FORMATION_MAX_NUM = 3;
class AdamSmasherFormationView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.eHp = void 0, this.tHp = void 0, this.iHp = void 0, this
            .DynamicRoleGroupLayout = void 0, this.rHp = void 0, this.oHp = [], this.nHp = [], this.sHp = [],
            this.g_0 = new Set, this.xOe = 0, this.NLu = void 0, this.aHp = e => {
                var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                    i = new Array;
                for (let e = 1; e <= exports.FORMATION_MAX_NUM; e++) t.has(e) && i.push(t.get(e));
                for (const r of e) i.includes(r) || i.push(r);
                this.DynamicRoleGroupLayout.RefreshByData(this.eFu(i))
            }, this.tFu = () => {
                var e = new AdamFormationRoleContainer;
                return e.RefreshRole = this.iFu, e.RecommendedRoleIdSet = this.g_0, e
            }, this.iFu = e => {
                this.NLu = e, this.rFu(), this.Svt()
            }, this.hHp = () => {
                var e = new WeeklyRogueRolePosItem_1.WeeklyRogueRolePosItem;
                return e.OnBtnClickFunc = this.nFu, e
            }, this.nFu = e => {
                if (e) {
                    var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                        i = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
                    for (const r of t)
                        if (r[1] === e) {
                            t.delete(r[0]), i.delete(e.GetDataId());
                            break
                        } this.DynamicRoleGroupLayout.GetScrollItemItems()
                        .forEach(e => {
                            e.Refresh()
                        }), this.rFu(), this.Svt()
                }
            }, this.xJu = () => {
                var e = this.VLu();
                0 === e.length ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById(
                    "NoRole") : (Log_1.Log.CheckInfo() && Log_1.Log.Info("Activity", 99,
                        "[AdamSmasherFormation] 提交编队开始挑战"), UiLayer_1.UiLayer.SetShowMaskLayer(
                        "AdamSmasherFormationView.StartChallenge", !0), AdamSmasherController_1
                    .AdamSmasherController.RequestStartChallenge(this.xOe, e)
                    .finally(() => {
                        UiLayer_1.UiLayer.SetShowMaskLayer("AdamSmasherFormationView.StartChallenge", !
                            1)
                    }))
            }, this.jLu = () => {
                if (this.NLu) {
                    var e = this.NLu.GetDataId(),
                        t = this.VLu();
                    const i = this.sHp.map(e => e.GetDataId()),
                        r = t.filter(e => i.includes(e));
                    t = {
                        AgentType: 0,
                        SelectRoleId: e,
                        RoleIdList: r.concat(i.filter(e => !r.includes(e))),
                        TeamPositionType: 2
                    };
                    ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam(t)
                } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "CharacterDetailsTip")
            }, this.fFo = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(this.lHp())
            }, this.I5t = () => {
                this.CloseMe()
            }, this.g3e = e => {
                e.has(CyberPunkController_1.CyberPunkController.CurrentActivityId) && ControllerHolder_1
                    .ControllerHolder.ActivityController.ShowActivityRefreshAndBackToBattleView()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIDynScrollViewComponent],
            [2, UE.UIItem],
            [7, UE.UIHorizontalLayout],
            [8, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIText],
            [6, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.xOe = this.OpenParam ?? 0, ModelManager_1.ModelManager.RoleSelectModel.ClearData();
        var e = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(this.I5t), this.lqe
            .SetHelpCallBack(this.fFo), e.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), this.eHp = new ButtonItem_1.ButtonItem, e.push(this.eHp
                .CreateThenShowByActorAsync(this.GetItem(9)
                    .GetOwner())), this.eHp.SetFunction(this.jLu), this.tHp = new ButtonItem_1.ButtonItem, e
            .push(this.tHp.CreateThenShowByActorAsync(this.GetItem(10)
                .GetOwner())), this.tHp.SetFunction(this.xJu), this.iHp = new FilterSortEntrance_1
            .FilterSortEntrance(this.GetItem(3), this.aHp), e.push(this.sFu()), this.rHp = new GenericLayout_1
            .GenericLayout(this.GetHorizontalLayout(7), this.hHp), this.rFu(), await Promise.all(e), this.lqe
            .SetHelpBtnActive(!0)
    }
    OnStart() {
        this.iHp.UpdateData(4, this.oHp), this.aHp(this.oHp), this.IG_(), this.Svt()
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivityClose, this.g3e)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.RoleSelectModel.ClearData(), this.iHp?.Destroy(), this.iHp = void 0
    }
    async sFu() {
        ModelManager_1.ModelManager.RoleSelectModel.ClearData(), this.g_0 = new Set(AdamSmasherController_1
            .AdamSmasherController.GetUpRoleIds(this.xOe)), this.sHp = [...ModelManager_1.ModelManager
            .RoleModel.GetRoleList()
        ], this.nHp.length = 0;
        for (const t of AdamSmasherController_1.AdamSmasherController.GetTrialRoleIds(this.xOe)) {
            var e = ConfigManager_1.ConfigManager.TrialRoleConfig?.GetTrialRoleConfig(t);
            e && (e = new(RoleUtils_1.RoleUtils.IsSpecialTrialRole(e.Id) ? RoleSpecialRobotData_1
                .RoleSpecialRobotData : RoleRobotData_1.RoleRobotData)(e.Id), this.nHp.push(e))
        }
        this.oHp = [...this.nHp, ...this.sHp], this.DynamicRoleGroupLayout = new DynScrollView_1
            .DynamicScrollView(this.GetUIDynScrollViewComponent(1), this.GetItem(2),
                new AdamFormationRoleSizeItem, this.tFu), await this.DynamicRoleGroupLayout.Init(), this
            .GetUIDynScrollViewComponent(1)
            .IsNavigateScrollFixedValue = !0, this.DynamicRoleGroupLayout.RefreshByData(this.eFu(this.oHp))
    }
    eFu(e = this.oHp) {
        var t = [],
            i = this.aFu(e, !0),
            r = {
                TitleTextId: "AdamChallenge_TrialRole",
                IsEmpty: 0 === i.length
            },
            r = (t.push({
                IsTitleType: !0,
                TitleInfo: r
            }), 0 < i.length && t.push({
                IsTitleType: !1,
                DataList: i
            }), this.aFu(e, !1)),
            i = {
                TitleTextId: "AdamChallenge_OwnRole",
                IsEmpty: 0 === r.length
            };
        return t.push({
            IsTitleType: !0,
            TitleInfo: i
        }), 0 < r.length && t.push({
            IsTitleType: !1,
            DataList: r
        }), t
    }
    aFu(e, t) {
        var i = [];
        for (const r of e) r.IsTrialRole() === t && i.push(r);
        const o = new Map;
        return i.forEach((e, t) => {
            o.set(e, t)
        }), i.sort((e, t) => {
            var i = e.GetLevelData()
                .GetLevel(),
                r = t.GetLevelData()
                .GetLevel();
            return i !== r ? r - i : (r = this.g_0.has(e.GetDataId()) ? 1 : 0) != (i = this.g_0.has(t
                .GetDataId()) ? 1 : 0) ? i - r : (o.get(e) ?? 0) - (o.get(t) ?? 0)
        })
    }
    VLu() {
        var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
            i = new Array;
        for (let e = 1; e <= exports.FORMATION_MAX_NUM; e++) {
            var r = t.get(e);
            r && i.push(r.GetDataId())
        }
        return i
    }
    rFu() {
        var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
            i = new Array;
        for (let e = 1; e <= exports.FORMATION_MAX_NUM; e++) {
            var r = {};
            t.has(e) && (r.Data = t.get(e), r.IsRecommend = !1), i.push(r)
        }
        this.rHp.RefreshByData(i)
    }
    Svt() {
        var e = 0 < ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap.size;
        this.tHp?.SetEnableClick(e)
    }
    IG_() {
        var e = ConfigManager_1.ConfigManager.CyberPunkConfig?.GetStageConfig(this.xOe);
        e && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "AdamChallenge_Level", e.Level), 0 < e
            .BuffNum.length ? LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.BuffDesc, ...e
            .BuffNum) : LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), e.BuffDesc))
    }
    lHp() {
        return 0
    }
}
exports.AdamSmasherFormationView = AdamSmasherFormationView;
class AdamFormationRoleContainer extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.RefreshRole = void 0, this.RecommendedRoleIdSet = void 0, this.tFe = void 0,
            this.Pe = void 0, this.m0o = [], this.zGu = () => {
                var e = new AdamFormationRoleGridItem;
                return e.BindOnExtendToggleStateChanged(this.ToggleFunction), e.BindOnCanExecuteChange(this
                    .CanExecuteChangeFunction), e.RecommendedRoleIdSet = this.RecommendedRoleIdSet, e
            }, this.ToggleFunction = e => {
                var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                    i = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet,
                    r = e.Data;
                if (0 === e.State) {
                    for (const o of t)
                        if (o[1] === r) {
                            t.delete(o[0]), i.delete(r.GetDataId());
                            break
                        }
                } else if (1 === e.State)
                    for (let e = 1; e <= exports.FORMATION_MAX_NUM; e++)
                        if (!t.has(e)) {
                            t.set(e, r), i.add(r.GetDataId());
                            break
                        } this.tFe?.RefreshWithoutDataSync(), this.RefreshRole?.(r)
            }, this.CanExecuteChangeFunction = (e, t, i) => {
                if (0 === i) {
                    if (ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap.size >= exports
                        .FORMATION_MAX_NUM) return ControllerHolder_1.ControllerHolder.ScrollingTipsController
                        .ShowTipsById("EditBattleTeamRoleFull"), !1;
                    var r = e.GetRoleId();
                    for (const o of ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap.values())
                        if (o.GetRoleId() === r) return ControllerHolder_1.ControllerHolder
                            .ScrollingTipsController.ShowTipsByTextId("Text_SameRole_Text"), !1
                }
                return !0
            }
    }
    async Init(e) {
        await super.CreateByActorAsync(e.GetOwner(), void 0, !0)
    }
    ClearItem() {}
    GetUsingItem(e) {
        return (e.IsTitleType ? this.GetItem(2) : this.GetGridLayout(0))
            .GetOwner()
    }
    Update(e, t) {
        (this.Pe = e)
        .IsTitleType ? this.mGe() : this.HLu()
    }
    InitData(e) {
        this.Pe = e
    }
    Refresh() {
        this.Pe.IsTitleType ? this.mGe() : this.tFe?.RefreshWithoutDataSync()
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIGridLayout],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetItem(2)
            .SetUIActive(!1), this.GetGridLayout(0)
            .RootUIComp.SetUIActive(!1)
    }
    mGe() {
        this.GetGridLayout(0)
            .RootUIComp.SetUIActive(!1);
        var e = this.Pe.TitleInfo;
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.TitleTextId), this.GetItem(4)
            .SetUIActive(e.IsEmpty), this.GetItem(2)
            .SetUIActive(!0)
    }
    HLu() {
        this.GetItem(2)
            .SetUIActive(!1), this.tFe || (this.tFe = new GenericLayout_1.GenericLayout(this.GetGridLayout(0),
                this.zGu));
        const r = this.Pe.DataList ?? [];
        var e = () => {
                var e = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
                for (const t of e.values()) this.m0o.indexOf(t) !== r.indexOf(t) && (ModelManager_1.ModelManager
                    .RoleSelectModel.SelectedRoleSet.delete(t.GetDataId()), this.tFe.GetLayoutItemByKey(t
                        .GetDataId())
                    ?.OnDeselected(!1));
                for (const i of e.values()) ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.add(i
                        .GetDataId()), this.tFe.GetLayoutItemByKey(i.GetDataId())
                    ?.OnForceSelected(!0);
                this.m0o = r
            },
            t = 0 < r.length;
        this.tFe.GetRootUiItem()
            .SetUIActive(t), t && this.tFe.RefreshByData(r, e, !0)
    }
}
exports.AdamFormationRoleContainer = AdamFormationRoleContainer;
class AdamFormationRoleGridItem extends WeeklyRogueRoleGridItem_1.WeeklyRogueRoleGridItem {
    constructor() {
        super(...arguments), this.RecommendedRoleIdSet = void 0
    }
    OnRefresh(e, t, i) {
        var r = e.GetDataId(),
            o = ModelManager_1.ModelManager.RoleSelectModel.GetRoleIndex(r),
            s = ModelManager_1.ModelManager.RoleModel.GetRoleSkillBranchIndexInCurrentGamePlay(r),
            o = {
                Type: 2,
                ItemConfigId: r,
                SkinId: e.GetRoleSkinId(),
                BottomTextId: "Text_LevelShow_Text",
                BottomTextParameter: [e.GetLevelData()
                    .GetLevel()
                ],
                Index: 0 < o ? o : void 0,
                ElementId: e.GetRoleConfig()
                    .ElementId,
                IsDisable: !1,
                Data: e,
                SkillBranchIndex: -1 < s ? s : void 0,
                IsRecommendBottomVisible: this.RecommendedRoleIdSet?.has(r) ?? !1,
                IsTrialBottomVisible: e.IsTrialRole()
            },
            s = (this.Apply(o), ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet.has(r));
        this.SetSelected(s, !0)
    }
}
class AdamFormationRoleSizeItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eqe = void 0
    }
    async Init(e) {
        await super.CreateByActorAsync(e.GetOwner(), void 0, !0)
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIGridLayout],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem]
        ]
    }
    GetItemSize(e) {
        return void 0 === this.eqe && (this.eqe = Vector2D_1.Vector2D.Create()), e.IsTitleType ? (e = this
            .GetItem(2), this.eqe.Set(e.GetWidth(), e.GetHeight())) : (e = this.GetGridLayout(0)
            .RootUIComp, this.eqe.Set(e.GetWidth(), e.GetHeight())), this.eqe.ToUeVector2D(!0)
    }
    ClearItem() {}
}
exports.AdamFormationRoleSizeItem = AdamFormationRoleSizeItem;
//# sourceMappingURL=AdamSmasherFormationView.js.map
