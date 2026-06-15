"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.KurotatoHandBookRolePanel = exports.KurotatoHandBookRoleTabView = void 0;
const UE = require("ue"),
    LevelGeneralCommons_1 = require("../../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require("../../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder"),
    ConditionGroupData_1 = require("../../../Activity/ConditionGroupData"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    KurotatoWeaponSmallItemGrid_1 = require("../Components/KurotatoWeaponSmallItemGrid"),
    KurotatoRoleGridItem_1 = require("../RoleSelect/KurotatoRoleGridItem"),
    INIT_WEAPON_MAX_NUM = 4;
class KurotatoHandBookRoleTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.MTp = new KurotatoHandBookRolePanel
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        await this.MTp.CreateThenShowByActorAsync(this.GetItem(0).GetOwner(), this.ExtraParams)
    }
    OnShowUiTabViewFromToggle() {
        this.MTp.RefreshRoleList()
    }
    OnShowUiTabViewFromView() {
        this.MTp.RefreshRoleList()
    }
    HideUiTabView(i) {
        super.HideUiTabView(i), ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData().ReadRoleRedDot()
    }
}
exports.KurotatoHandBookRoleTabView = KurotatoHandBookRoleTabView;
class KurotatoHandBookRolePanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.ETp = void 0, this.ITp = void 0, this.dFe = 0, this.Wke = [], this.B61 = void 0, this.xdC = void 0, this.BZa = void 0, this.OnCloseView = void 0, this.TTp = async t => {
            this.dFe = t;
            var i = this.Wke.findIndex(i => i === t);
            this.B61?.SelectGridProxy(i), await this.Og()
        }, this.uyi = () => {
            var i = new KurotatoRoleGridItem_1.KurotatoRoleGridItem;
            return i.IsHandBookContext = !0, i.SetToggleClickCallback(i => {
                this.TTp(i)
            }), i
        }, this.RTp = t => {
            var i = this.ETp.GetKurotatoRoleData(this.dFe),
                e = i.InitWeaponIds.map(i => ({
                    CardType: 0,
                    SelectId: i,
                    IsConfigId: !0
                })),
                o = i.InitItemIds.map(i => ({
                    CardType: 1,
                    SelectId: i,
                    IsConfigId: !0
                })),
                e = [...e, ...o],
                o = [...i.InitWeaponIds, ...i.InitItemIds];
            UiManager_1.UiManager.OpenView("KurotatoPopupWeaponDetailView", {
                Index: o.findIndex(i => i === t.Id),
                CardData: e,
                IsOutSide: !0
            })
        }, this.Bqe = () => {
            const e = new KurotatoWeaponSmallItemGrid_1.KurotatoWeaponSmallItemGrid;
            return e.BindCallback((i, t) => {
                1 === t && (0 !== i.Id && this.RTp(i), e.GetItemGridExtendToggle().SetToggleState(0, !1))
            }), e
        }, this.LTp = () => {
            var i = this.ETp.GetKurotatoRoleData(this.dFe).ConditionId,
                t = [];
            for (const r of ConfigManager_1.ConfigManager.ConditionConfig.GetGroupConditionIds(i)) {
                var e, o = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(r);
                let i = -1;
                o.AccessId && (e = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(o.AccessId), i = e.SkipName), t.push({
                    ConditionId: r,
                    ConditionTextId: o.Description,
                    IsFinished: ControllerHolder_1.ControllerHolder.LevelGeneralController.CheckCondition(r.toString(), void 0, !1),
                    AccessId: o.AccessId,
                    AccessType: i
                })
            }
            UiManager_1.UiManager.OpenView("CommonConditionView", new ConditionGroupData_1.ConditionGroupData(i, t))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.SpineSkeletonAnimationComponent],
            [3, UE.UIText],
            [4, UE.UIText],
            [5, UE.UILayoutBase],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIItem],
            [12, UE.UIArtText],
            [13, UE.UITexture],
            [14, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        this.ETp = ActivityControllerHolder_1.ActivityControllerHolder.KurotatoActivityController.GetActivityData();
        var i = this.OpenParam,
            i = (this.ITp = i.LevelSelectViewData, this.OnCloseView = i.OnCloseView, this.B61 = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(0), this.GetItem(1).GetOwner(), this.uyi), this.xdC = new GenericLayout_1.GenericLayout(this.GetLayoutBase(5), this.Bqe), []);
        this.Wke = this.ETp.GetKurotatoRoleList().map(i => i.Id), i.push(this.B61.RefreshByDataAsync(this.Wke, !0)), this.BZa = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, this.BZa.ButtonCallBack = this.LTp, i.push(this.BZa.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())), await Promise.all(i), this.dFe = this.ITp?.RoleId ?? this.Wke[0], await this.TTp(this.dFe), this.GetItem(14)?.SetUIActive(!1), this.GetButton(10)?.RootUIComp.SetUIActive(!1)
    }
    async Og() {
        for (var i = this.ETp.GetKurotatoRoleData(this.dFe), t = this.GetSpine(2), e = t.GetOwner().GetComponentByClass(UE.UIItem.StaticClass()), o = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(i.RealRoleSkinId), r = o.FormationSpineAtlas, s = o.FormationSpineSkeletonData, o = o.SpineParam, r = (await this.SetSpineAssetByPath(r, s, t), t.SetAnimation(0, "idle", !0), e.SetAnchorOffsetX(o[0]), e.SetAnchorOffsetY(o[1]), e.SetUIItemScale(new UE.Vector(o[2], o[2], o[2])), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), i.Desc, ...i.DescParam), i.InitWeaponIds.map(i => ({
                Type: 0,
                Id: i,
                IncId: 0,
                Count: 0
            }))), s = i.InitItemIds.map(i => ({
                Type: 1,
                Id: i,
                IncId: 0,
                Count: 0
            })), a = [...r, ...s]; a.length < INIT_WEAPON_MAX_NUM;) a.push({
            Type: 0,
            Id: 0,
            IncId: 0,
            Count: 0
        });
        this.xdC?.RefreshByData(a), this.BZa?.SetUiActive(!i.IsUnLock), this.BZa?.SetButtonVisible(!i.IsUnLock), i.IsUnLock || (t = LevelGeneralCommons_1.LevelGeneralCommons.GetConditionGroupHintText(i.ConditionId), this.BZa?.SetTextByTextId(t)), this.bTp()
    }
    bTp() {
        var i = this.ETp.GetKurotatoRoleData(this.dFe);
        if (this.GetItem(11)?.SetUIActive(i.HasHistory), i.HasHistory)
            for (const t of ConfigManager_1.ConfigManager.KurotatoConfig.GetWaveLevelConfigList())
                if (t.WaveRange[0] <= i.HistoryWave && i.HistoryWave <= t.WaveRange[1]) {
                    this.SetTextureByPath(t.Icon, this.GetTexture(13));
                    break
                }
    }
    RefreshRoleList() {
        this.B61?.RefreshAllGridProxies()
    }
}
exports.KurotatoHandBookRolePanel = KurotatoHandBookRolePanel;
//# sourceMappingURL=KurotatoHandBookRoleTabView.js.map