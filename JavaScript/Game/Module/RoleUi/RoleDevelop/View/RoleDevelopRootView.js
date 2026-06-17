"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleDevelopRootView = void 0;
const UE = require("ue"),
    MultiTextLang_1 = require("../../../../../Core/Define/ConfigQuery/MultiTextLang"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    FilterSortEntrance_1 = require("../../../Common/FilterSort/FilterSortEntrance"),
    CommonSelectItem_1 = require("../../../Roguelike/View/CommonSelectItem"),
    UiSceneManager_1 = require("../../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../../UiModel/UiModelUtil"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    RoleController_1 = require("../../RoleController"),
    RoleInstance_1 = require("../../View/ViewData/RoleInstance"),
    RoleViewViewModel_1 = require("../../View/ViewData/RoleViewViewModel"),
    RoleDevelopDefine_1 = require("../RoleDevelopDefine"),
    RoleDevelopUtil_1 = require("../RoleDevelopUtil"),
    RoleDevelopCategoryItem_1 = require("./RoleDevelopCategoryItem"),
    RoleDevelopGridItem_1 = require("./RoleDevelopGridItem"),
    RoleDevelopHotRoleGridItem_1 = require("./RoleDevelopHotRoleGridItem"),
    RoleDevelopProjectPhantomPanel_1 = require("./RoleDevelopProjectPhantomPanel"),
    RoleDevelopProjectRolePanel_1 = require("./RoleDevelopProjectRolePanel"),
    RoleDevelopProjectSkillPanel_1 = require("./RoleDevelopProjectSkillPanel"),
    RoleDevelopProjectWeaponPanel_1 = require("./RoleDevelopProjectWeaponPanel"),
    RoleDevelopTagItem_1 = require("./RoleDevelopTagItem");
class RoleDevelopRootView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.OpenParam = void 0, this.zVp = void 0, this.JVp = void 0, this.tFe = void 0,
            this.ZVp = void 0, this.e5p = !1, this.t5p = void 0, this.i5p = void 0, this.r5p = void 0, this
            .aho = void 0, this.adi = void 0, this.m0o = [], this.o5p = [], this.n5p = new Map, this.s5p =
            new Map, this.a5p = new Map, this.nt0 = !1, this.tiv = !1, this.yil = void 0, this.dV1 = () => {
                this.CloseMe()
            }, this.h5p = () => {
                var e = new RoleDevelopHotRoleGridItem_1.RoleDevelopHotRoleGridItem;
                return e.BindOnExtendToggleStateChanged(this.l5p), e.BindOnCanExecuteChange(this._5p), e
            }, this.u5p = () => {
                var e = new RoleDevelopGridItem_1.RoleDevelopGridItem;
                return e.BindOnExtendToggleStateChanged(this.c5p), e.BindOnCanExecuteChange(this.d5p), e
            }, this.c5p = e => {
                this.st0(e.Data)
            }, this.d5p = (e, t, i) => !!this.e5p || e.GetId() !== this.ZVp?.GetId(), this.l5p = e => {
                this.at0(e.Data)
            }, this._5p = (e, t, i) => !this.e5p || e.GetId() !== this.ZVp?.GetId(), this.g5p = () => {
                var e = new RoleDevelopCategoryItem_1.RoleDevelopCategoryItem;
                return e.SetToggleCallback(this.f5p), e.SetCanExecuteCallback(this.C5p), e
            }, this.f5p = e => {
                this.r5p.DeselectCurrentGridProxy(), this.r5p.SelectGridProxyByKey(e.CategoryType), this.i5p = e
                    .CategoryType, this.AVp(), this.n5p.get(this.i5p)
                    ?.PlaySequenceByName("Start")
            }, this.C5p = e => e.CategoryType !== this.i5p, this.Z4d = () => {
                var e = this.ZVp.GetId(),
                    e = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId === e ? 0 : e;
                ControllerHolder_1.ControllerHolder.RoleController.RequestUpdateDevelopTarget(e, 2)
            }, this.S9d = () => {
                this.eVd(), this.tFe.RefreshWithoutDataSync(), this.JVp.RefreshWithoutDataSync()
            }, this.To_ = () => {
                this.tiv = !0
            }, this.qdi = e => {
                void 0 !== this.i5p && this.n5p.get(this.i5p)
                    .OnCommonItemCountAnyChange(e)
            }, this.p5p = (e, t, i) => {
                var s = e;
                this.m0o = s;
                const o = new Map;
                for (let e = 0; e < s.length; e++) o.set(s[e].GetRoleId(), e);
                const h = ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId;
                this.o5p.sort((e, t) => {
                        e = e.GetId(), t = t.GetId();
                        if (0 < h) {
                            if (e === h) return -1;
                            if (t === h) return 1
                        }
                        return (o.get(e) ?? Number.MAX_SAFE_INTEGER) - (o.get(t) ?? Number.MAX_SAFE_INTEGER)
                    }), this.tFe.RefreshByData(this.o5p, this.v5p, !0), this.GetScrollViewWithScrollbar(24)
                    .SetScrollProgress(0)
            }, this.v5p = () => {
                void 0 === this.ZVp && (this.ZVp = this.o5p[0]);
                var e = this.ZVp.GetId();
                this.Vl0(e) && (this.tFe.SelectGridProxyByKey(e), this.st0(this.ZVp))
            }, this.y5p = () => {
                var e = this.ZVp.GetId();
                this.Vl0(e) || (this.JVp.SelectGridProxyByKey(e, !0), this.at0(this.ZVp))
            }, this.S5p = () => {
                var e = this.ZVp.GetId();
                RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(e) ? ControllerHolder_1.ControllerHolder
                    .ChannelController.OpenGameIntroduction() : ControllerHolder_1.ControllerHolder
                    .ChannelController.OpenGameIntroductionByRoleId(e)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIGridLayout],
            [2, UE.UIGridLayout],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIHorizontalLayout],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIExtendToggle],
            [23, UE.UIButtonComponent],
            [24, UE.UIScrollViewWithScrollbarComponent]
        ], this.BtnBindInfo = [
            [22, this.Z4d],
            [23, this.S5p]
        ]
    }
    async OnBeforeStartAsync() {
        this.Fq(), RoleController_1.RoleController.RequestRoleDevelopVisionRecommendData(),
            await RoleController_1.RoleController.RequestRoleDevelopDependentData(), await this.M5p(),
            await this.E5p(), await this.I5p(), this.T5p(), await this.R5p(), this.L5p(), this.w5p()
    }
    OnStart() {
        this.GetButton(23)
            .RootUIComp.SetUIActive(!0), this.b5p(), this.P5p(), this.U5p(), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.RoleDevTargetRoleIdChange, this.S9d), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.ActiveRole, this.To_)
    }
    OnHandleLoadScene() {
        var e = ModelManager_1.ModelManager.RoleModel.GetCurSelectMainRoleId();
        this.yil = new RoleViewViewModel_1.RoleViewViewModel(e, !0), this.yil.HandleLoadScene()
    }
    OnHandleReleaseScene() {
        this.yil && this.yil.HandleReleaseScene(), this.yil = void 0
    }
    OnBeforeDestroy() {
        this.D5p(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoleDevTargetRoleIdChange, this
            .S9d), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange,
            this.qdi), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.ActiveRole, this.To_)
    }
    OnBeforeShow() {
        this.A5p(), this.tiv && (this.o5p = ModelManager_1.ModelManager.RoleDevelopModel
                .GetNormalRoleDevelopData(), this.m0o = [], this.b5p(), this.P5p()), this.tiv = !1, this.nt0 &&
            (this.m5p(), this.AVp(!0), this.Mo0(), this.tFe.RefreshWithoutDataSync(), this.JVp
                .RefreshWithoutDataSync()), this.nt0 = !1
    }
    OnBeforeHide() {
        this.nt0 = !0
    }
    Fq() {
        this.o5p = ModelManager_1.ModelManager.RoleDevelopModel.GetNormalRoleDevelopData();
        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData();
        const t = this.OpenParam?.RoleId;
        t && (this.ZVp = this.o5p.find(e => e.GetId() === t) ?? e.find(e => e.GetId() === t))
    }
    w5p() {
        this.adi = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(4), this.p5p)
    }
    async M5p() {
        this.zVp = new PopupCaptionItem_1.PopupCaptionItem, this.zVp.SetCloseCallBack(this.dV1), await this.zVp
            .CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner()), this.zVp.SetTitleByTextIdAndArgNew("RoleProject_Name")
    }
    async E5p() {
        this.t5p = new RoleDevelopTagItem_1.RoleDevelopTagItem, await this.t5p.CreateThenShowByActorAsync(this
            .GetItem(8)
            .GetOwner())
    }
    async I5p() {
        this.aho = new CommonSelectItem_1.CommonElementItem, await this.aho.CreateThenShowByActorAsync(this
            .GetItem(10)
            .GetOwner())
    }
    T5p() {
        this.r5p = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(11), this.g5p)
    }
    async R5p() {
        var e = new RoleDevelopProjectRolePanel_1.RoleDevelopProjectRolePanel,
            t = this.GetItem(13),
            i = this.GetItem(14),
            e = (await e.CreateThenShowByResourceIdAsync("UiItem_PlanRole", t), this.n5p.set(1, e), this.s5p
                .set(1, t), this.a5p.set(1, i), new RoleDevelopProjectWeaponPanel_1
                .RoleDevelopProjectWeaponPanel),
            t = this.GetItem(17),
            i = this.GetItem(18),
            e = (await e.CreateThenShowByResourceIdAsync("UiItem_PlanWeapon", t), this.n5p.set(2, e), this.s5p
                .set(2, t), this.a5p.set(2, i), new RoleDevelopProjectPhantomPanel_1
                .RoleDevelopProjectPhantomPanel),
            t = this.GetItem(19),
            i = this.GetItem(20),
            e = (await e.CreateThenShowByResourceIdAsync("UiItem_PlanVision", t), this.n5p.set(3, e), this.s5p
                .set(3, t), this.a5p.set(3, i), new RoleDevelopProjectSkillPanel_1.RoleDevelopProjectSkillPanel
                ),
            t = this.GetItem(15),
            i = this.GetItem(16);
        await e.CreateThenShowByResourceIdAsync("UiItem_PlanRoleSkill", t), this.n5p.set(4, e), this.s5p.set(4,
            t), this.a5p.set(4, i)
    }
    L5p() {
        var e = this.GetItem(3)
            .GetOwner();
        this.JVp = new GenericLayout_1.GenericLayout(this.GetGridLayout(1), this.h5p, e), this.tFe =
            new GenericLayout_1.GenericLayout(this.GetGridLayout(2), this.u5p, e)
    }
    D5p() {
        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (e = e.Model, UiModelUtil_1.UiModelUtil.SetDitherEffect(e, 1), UiModelUtil_1.UiModelUtil
            .SetVisible(e, !0))
    }
    A5p() {
        var e = UiSceneManager_1.UiSceneManager.GetRoleSystemRoleActor();
        e && (e = e.Model, UiModelUtil_1.UiModelUtil.SetDitherEffect(e, 0), UiModelUtil_1.UiModelUtil
            .SetVisible(e, !1))
    }
    b5p() {
        var e = this.o5p;
        if (this.m0o.length <= 0) {
            for (const i of e) {
                var t = i.GetId();
                let e = ModelManager_1.ModelManager.RoleModel.GetRoleInstanceById(t);
                e = e || new RoleInstance_1.RoleInstance(t), this.m0o.push(e)
            }
            this.adi.UpdateData(47, this.m0o)
        } else this.tFe.RefreshByData(this.o5p, this.v5p, !0)
    }
    P5p() {
        var e = ModelManager_1.ModelManager.RoleDevelopModel.GetAllHotRoleDevelopData(!0);
        e.length <= 0 ? this.JVp.SetActive(!1) : (this.JVp.SetActive(!0), this.JVp.RefreshByData(e, this.y5p, !
            0))
    }
    U5p() {
        var e = [...RoleDevelopDefine_1.roleDevelopCategoryConfig];
        void 0 === this.i5p && (this.i5p = this.OpenParam?.CategoryType ?? 1), this.r5p.RefreshByData(e, () => {
            this.r5p.SelectGridProxyByKey(this.i5p, !0)
        })
    }
    m5p() {
        var e;
        this.ZVp && (e = this.ZVp.GetDevelopRoleData(), this.GetText(6)
            .SetText(e.GetName()), this.SetTextureByPath(e.GetRoleSmallIconPath(), this.GetTexture(5)), this
            .aho.Refresh(e.GetElementId(), !1, 0), this.t5p.RefreshByData(this.ZVp.GetHotRoleTag()), this
            .x5p(), this.eVd())
    }
    x5p() {
        var e, t, i = this.GetText(9);
        !this.ZVp || 0 === (t = this.ZVp.GetDevelopRoleData()
            .GetKeyProperty()) ? i.SetUIActive(!1) : (e = ConfigManager_1.ConfigManager.RoleDevConfig
            .GetRoleDevProjectConfig(this.ZVp.GetId()), t = ConfigManager_1.ConfigManager.RoleDevConfig
            .GetPropertyIndexConfigByIndex(t), i.SetUIActive(!0), e = 1 === e.PropertyValue[0] ? e
            .PropertyValue[1].toString() : (e.PropertyValue[1] / 100)
            .toFixed(1) + "%", t = MultiTextLang_1.configMultiTextLang.GetLocalTextNew(t.Name) + " " + e,
            t = StringUtils_1.StringUtils.Format(MultiTextLang_1.configMultiTextLang.GetLocalTextNew(
                "RoleProject_TargetProperty"), t), i.SetText(t))
    }
    AVp(e = !1) {
        if (this.ZVp && void 0 !== this.i5p) {
            for (var [t, i] of this.s5p) i.SetUIActive(t === this.i5p);
            for (var [s, o] of this.a5p) o.SetUIActive(s === this.i5p);
            this.n5p.get(this.i5p)
                .RefreshView(this.ZVp, e);
            e = 3 === this.i5p && RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(this.ZVp.GetId());
            this.GetItem(21)
                .SetUIActive(e)
        }
    }
    eVd() {
        var e = this.ZVp.GetId(),
            t = this.GetExtendToggle(22),
            e = (t.RootUIComp.SetUIActive(!0), ModelManager_1.ModelManager.RoleDevelopModel.DevTargetRoleId ===
                e ? 1 : 0);
        t.SetToggleStateForce(e, !1)
    }
    Mo0() {
        var e = this.r5p.GetLayoutItemList(),
            t = this.ZVp.GetProjectData();
        for (const o of e) {
            var i = o.CategoryType,
                s = t.IsShowUpgradeHint(i),
                i = t.IsShowFinishHint(i);
            o.RefreshHint(s, i)
        }
    }
    at0(e) {
        this.tFe.DeselectCurrentGridProxy(), this.JVp.DeselectCurrentGridProxy(), this.JVp.SelectGridProxyByKey(
                e.GetId()), this.ZVp = e, this.e5p = !0, this.m5p(), this.AVp(), this.Mo0(), this.UiViewSequence
            .PlayOrReplaySequenceByName("Switch")
    }
    st0(e) {
        this.tFe.DeselectCurrentGridProxy(), this.JVp.DeselectCurrentGridProxy(), this.tFe.SelectGridProxyByKey(
                e.GetId()), this.ZVp = e, this.e5p = !1, this.m5p(), this.AVp(), this.Mo0(), this.UiViewSequence
            .PlayOrReplaySequenceByName("Switch")
    }
    Vl0(e) {
        return !RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(e)
    }
}
exports.RoleDevelopRootView = RoleDevelopRootView;
//# sourceMappingURL=RoleDevelopRootView.js.map
